'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { QuoteRequestForm } from '@/components/forms/QuoteRequestForm';

export function QuoteModalButton({ productName }: { productName: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full sm:w-auto">
          <FileText className="h-4 w-4" />
          Request Quote for This Product
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a Quote</DialogTitle>
          <DialogDescription>
            Complete the form and a specialist will respond within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2">
          <QuoteRequestForm defaultProduct={productName} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
