
'use client' 

import { Button } from "@/components/ui/button"
import { LuArrowLeft, LuRefreshCw, LuTriangleAlert } from 'react-icons/lu'
import { useEffect } from 'react'
import { motion } from "framer-motion";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('ErrorPage');
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.2,
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] bg-background text-center p-4">
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-md w-full"
        >
            <motion.div variants={itemVariants} className="mb-4">
                <LuTriangleAlert className="h-16 w-16 text-destructive mx-auto" />
            </motion.div>
            
            <motion.h1 
                variants={itemVariants} 
                className="text-3xl font-bold tracking-tight sm:text-4xl font-headline"
            >
                {t('title')}
            </motion.h1>

            <motion.p 
                variants={itemVariants} 
                className="mt-4 text-muted-foreground"
            >
                {t('description')}
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-8 flex gap-4 justify-center">
                <Button onClick={() => reset()}>
                    <LuRefreshCw className="mr-2 h-4 w-4" /> {t('tryAgain')}
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/">
                        <LuArrowLeft className="mr-2 h-4 w-4" /> {t('goHome')}
                    </Link>
                </Button>
            </motion.div>
        </motion.div>
    </div>
  )
}

    