'use client';

import { FormEvent, useState } from 'react';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ReasonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  actionLabel: string;
  requiredReason?: boolean;
  isSubmitting?: boolean;
  onConfirm: (reason: string) => Promise<void> | void;
}

export default function ReasonDialog({
  open,
  onOpenChange,
  title,
  description,
  actionLabel,
  requiredReason = false,
  isSubmitting = false,
  onConfirm,
}: ReasonDialogProps) {
  const [reason, setReason] = useState('');
  const isReasonValid = !requiredReason || reason.trim().length > 0;

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setReason('');
    }
    onOpenChange(nextOpen);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (reason.trim().length === 0 && requiredReason) {
      return;
    }

    await onConfirm(reason.trim());
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <form className={'space-y-4'} onSubmit={handleSubmit}>
          <div className={'space-y-2'}>
            <Label htmlFor={'action-reason'}>
              Reason{requiredReason ? ' (required)' : ' (optional)'}
            </Label>
            <Textarea
              id={'action-reason'}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder={'Add context for the audit log'}
              aria-describedby={requiredReason ? 'action-reason-hint' : undefined}
              required={requiredReason}
            />
            {requiredReason ? (
              <p id={'action-reason-hint'} className={'text-xs text-muted-foreground'}>
                This reason is required and will be recorded in the audit log.
              </p>
            ) : null}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel type={'button'} disabled={isSubmitting}>
              Cancel
            </AlertDialogCancel>
            <Button type={'submit'} disabled={isSubmitting || !isReasonValid}>
              {isSubmitting ? 'Saving…' : actionLabel}
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
