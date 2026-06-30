
'use client';

import { useQuoteModal } from '@/hooks/use-quote-modal';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import RequestQuoteWizard from './request-quote-wizard';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

export default function RequestQuoteModal() {
  const { isOpen, onClose } = useQuoteModal();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent aria-describedby={undefined} className="max-w-4xl p-0 flex flex-col h-screen sm:h-auto sm:max-h-[90vh]">
        <DialogHeader className="p-6 pb-0 sr-only">
            <DialogTitle>Request a Quote</DialogTitle>
            <DialogDescription>A multi-step form to get a price estimate for our services.</DialogDescription>
        </DialogHeader>
        <div className="flex-grow overflow-hidden">
             <RequestQuoteWizard />
        </div>
      </DialogContent>
    </Dialog>
  );
}
