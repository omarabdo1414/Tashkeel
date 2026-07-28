'use client';

import { FormEvent, useState, useTransition } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { submitModeratorReviewDecision } from '@/app/moderator/course-review/[courseId]/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type ReviewDecision = 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED' | 'ESCALATED';

const decisionOptions: Array<{ value: ReviewDecision; label: string; description: string }> = [
  { value: 'APPROVED', label: 'Approve course', description: 'The course is ready to be published.' },
  { value: 'CHANGES_REQUESTED', label: 'Request changes', description: 'Return the course to its Tutor with feedback.' },
  { value: 'REJECTED', label: 'Reject course', description: 'Reject the submission with clear feedback.' },
  { value: 'ESCALATED', label: 'Escalate review', description: 'Send the course to an administrator for review.' },
];

interface ReviewDecisionDialogProps {
  courseId: string;
  courseTitle: string;
}

export default function ReviewDecisionDialog({ courseId, courseTitle }: ReviewDecisionDialogProps) {
  const [open, setOpen] = useState(false);
  const [decision, setDecision] = useState<ReviewDecision>('APPROVED');
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, startTransition] = useTransition();

  const requiresReason = decision === 'CHANGES_REQUESTED' || decision === 'REJECTED' || decision === 'ESCALATED';
  const selectedDecision = decisionOptions.find((option) => option.value === decision) ?? decisionOptions[0];
  const canSubmit = !isSubmitting && (!requiresReason || reason.trim().length > 0);

  const submitDecision = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (requiresReason && reason.trim().length === 0) {
      setError('Provide written feedback before submitting this decision.');
      return;
    }

    setError(null);
    startTransition(async () => {
      try {
        const result = await submitModeratorReviewDecision({
          courseId,
          decision,
          reason: reason.trim() || undefined,
        });
        if (result.error) {
          setError(result.error);
          return;
        }
        setOpen(false);
        setReason('');
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Unable to save this review decision.');
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type={'button'} className={'gap-2 bg-green-700 hover:bg-green-800'}>
          <CheckCircle2 className={'h-4 w-4'} aria-hidden={'true'} />
          Review decision
        </Button>
      </DialogTrigger>
      <DialogContent className={'max-h-[90vh] overflow-y-auto rounded-lg'}>
        <DialogHeader>
          <DialogTitle>Record review decision</DialogTitle>
          <DialogDescription>
            Select an outcome for <span className={'font-medium text-gray-800'}>{courseTitle}</span>. Tutors receive any required feedback.
          </DialogDescription>
        </DialogHeader>
        <form className={'space-y-5'} onSubmit={submitDecision}>
          <div className={'space-y-2'}>
            <label className={'text-sm font-medium text-gray-800'} htmlFor={'review-decision'}>
              Decision
            </label>
            <div className={'relative'}>
              <select
                id={'review-decision'}
                value={decision}
                onChange={(event) => {
                  setDecision(event.target.value as ReviewDecision);
                  setError(null);
                }}
                className={'h-10 w-full appearance-none rounded-md border border-gray-300 bg-white px-3 pr-10 text-sm text-gray-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20'}
              >
                {decisionOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className={'pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500'} aria-hidden={'true'} />
            </div>
            <p className={'text-sm text-gray-600'}>{selectedDecision.description}</p>
          </div>

          <div className={'space-y-2'}>
            <label className={'text-sm font-medium text-gray-800'} htmlFor={'review-reason'}>
              Feedback {requiresReason ? <span className={'text-red-600'}>(required)</span> : <span className={'text-gray-500'}>(optional)</span>}
            </label>
            <textarea
              id={'review-reason'}
              value={reason}
              onChange={(event) => {
                setReason(event.target.value);
                setError(null);
              }}
              required={requiresReason}
              rows={5}
              className={'w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20'}
              placeholder={requiresReason ? 'Explain the required follow-up clearly and specifically.' : 'Optional note for the Tutor.'}
            />
          </div>

          {error ? <p role={'alert'} className={'text-sm text-red-600'}>{error}</p> : null}

          <DialogFooter>
            <Button type={'button'} variant={'outline'} onClick={() => setOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type={'submit'} className={'bg-green-700 hover:bg-green-800'} disabled={!canSubmit}>
              {isSubmitting ? 'Saving…' : 'Confirm decision'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
