
"use server";

import * as z from "zod";
import { Resend } from "resend";
import React from 'react';
import { headers } from "next/headers";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

const quoteFormSchema = z.object({
  service: z.array(z.string()).refine(value => value.some(item => item), {
    message: "You have to select at least one service.",
  }),
  industry: z.string().min(1, "Please select an industry."),
  budget: z.string().min(1, "Please select a budget range."),
  timeline: z.string().min(1, "Please select a timeline."),
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(8, { message: "Phone number is required (at least 8 digits)." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  honeypot: z.string().optional(),
});

/**
 * Escape user input before it lands in the notification e-mail body. The quote
 * wizard below predates this and interpolates raw values; this path does not.
 */
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] as string
  );

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Please tell us your name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().max(32).optional().default(""),
  company: z.string().max(120).optional().default(""),
  topic: z.string().min(1, { message: "Please choose a topic." }),
  message: z.string().min(10, { message: "Please add a little more detail." }),
  honeypot: z.string().optional(),
});

/**
 * Short-form enquiry used by the contact page. Kept separate from the quote
 * wizard so the two flows stay independently tunable: the wizard qualifies a
 * project (service/industry/budget/timeline), this one just opens a
 * conversation and is therefore far cheaper to complete.
 */
export async function submitContactForm(values: z.input<typeof contactFormSchema>) {
  if (values.honeypot) {
    return { success: true, message: "Thank you for your submission." };
  }

  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, error: "Invalid form data." };
  }

  const { name, email, phone, company, topic, message } = validatedFields.data;

  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "Not available";
  const userAgent = headersList.get("user-agent") || "Not available";
  const referer = headersList.get("referer") || "Not available";
  const language = headersList.get("accept-language") || "Not available";
  const city = headersList.get("x-vercel-ip-city") || "Not available";
  const country = headersList.get("x-vercel-ip-country") || "Not available";

  const submissionTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Muscat" });

  try {
    const resend = getResendClient();
    if (!resend) {
      console.warn("[AI Studio] RESEND_API_KEY is not configured — skipping email delivery.");
      return { success: false, error: "Email delivery is not configured in this environment." };
    }

    const { error } = await resend.emails.send({
      from: "Gazelle Website <noreply@gazelletec.com>",
      to: "ajin@gazelletec.com",
      subject: `New Contact Message from ${escapeHtml(name)}`,
      reply_to: email,
      html: `
        <h1>New Contact Page Message</h1>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        <hr>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        <hr>
        <ul>
          <li><strong>Submission Time:</strong> ${submissionTime} (Oman Time)</li>
          <li><strong>IP Address:</strong> ${ip}</li>
          <li><strong>Location:</strong> ${city}, ${country}</li>
          <li><strong>Submission Page:</strong> ${referer}</li>
          <li><strong>Browser/OS:</strong> ${userAgent}</li>
          <li><strong>Language:</strong> ${language}</li>
        </ul>
        <p><em>Sent from the short contact form on /contact.</em></p>
      `,
    });

    if (error) {
      console.error("Resend API error detail:", JSON.stringify(error));
      throw new Error(error.message || "Failed to send email via Resend.");
    }

    return { success: true, message: "Message sent successfully!" };
  } catch (e: any) {
    console.error("Error submitting contact form:", e);
    return { success: false, error: e.message || "Something went wrong. Please try again." };
  }
}

export async function submitQuoteForm(values: z.infer<typeof quoteFormSchema>) {
  if (values.honeypot) {
    return { success: true, message: "Thank you for your submission." };
  }

  const validatedFields = quoteFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, error: "Invalid form data." };
  }

  const { name, email, phone, service, industry, budget, timeline, message } = validatedFields.data;

  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "Not available";
  const userAgent = headersList.get("user-agent") || "Not available";
  const referer = headersList.get("referer") || "Not available";
  const language = headersList.get("accept-language") || "Not available";

  const city = headersList.get("x-vercel-ip-city") || "Not available";
  const country = headersList.get("x-vercel-ip-country") || "Not available";

  const submissionTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Muscat" });

  const servicesList = service.join(', ');

  try {
    const resend = getResendClient();
    if (!resend) {
      console.warn("[AI Studio] RESEND_API_KEY is not configured — skipping email delivery.");
      return { success: false, error: "Email delivery is not configured in this environment." };
    }

    const { data, error } = await resend.emails.send({
      from: "Gazelle Quote Request <noreply@gazelletec.com>",
      to: "ajin@gazelletec.com",
      subject: `New Quote Request for ${name}`,
      reply_to: email,
      html: `
        <h1>New Quote Request</h1>
        <h2>Client Details:</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <hr>
        <h2>Project Requirements:</h2>
        <p><strong>Services of Interest:</strong> ${servicesList}</p>
        <p><strong>Industry:</strong> ${industry}</p>
        <p><strong>Estimated Budget (OMR):</strong> ${budget}</p>
        <p><strong>Desired Timeline:</strong> ${timeline}</p>
        <hr>
        <h2>Message:</h2>
        <p>${message}</p>
        <hr>
        <h2>Submission Details:</h2>
        <ul>
          <li><strong>Submission Time:</strong> ${submissionTime} (Oman Time)</li>
          <li><strong>IP Address:</strong> ${ip}</li>
          <li><strong>Location:</strong> ${city}, ${country}</li>
          <li><strong>Submission Page:</strong> ${referer}</li>
          <li><strong>Browser/OS:</strong> ${userAgent}</li>
          <li><strong>Language:</strong> ${language}</li>
        </ul>
        <hr>
        <p><em>This lead was generated from the multi-step quote wizard. The client has been instructed that they can reply to this email thread with any requirement documents.</em></p>
      `,
    });

    if (error) {
      console.error("Resend API error detail:", JSON.stringify(error));
      throw new Error(error.message || "Failed to send email via Resend.");
    }

    return { success: true, message: "Quote request sent successfully!" };

  } catch (e: any) {
    console.error("Error submitting form:", e);
    return { success: false, error: e.message || "Something went wrong. Please try again." };
  }
}
