'use client';

import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogHeader,
  DialogFooter,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { InferType, object, string } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ReactNode, useEffect, useId, useState, useTransition } from 'react';
import { ReloadIcon } from '@radix-ui/react-icons';
import { toast } from 'react-toastify';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '~/lib/utils';
import handleSendMessage from '~/actions/handleSendMessage';

export const userDetailsSchema = object({
  name: string()
    .trim()
    .required('Please enter your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: string()
    .trim()
    .required('Please enter your email address.')
    .email('Please enter a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  message: string()
    .trim()
    .required('Please enter a short message.')
    .max(2000, 'Message must be 2000 characters or fewer.'),
});

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function ConfirmationCharacterStage({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <div className="relative rounded-2xl border border-[#141513]/[0.12] bg-[#F3F4EE] pt-4 px-4 flex justify-center items-end overflow-hidden">
      {/* Animated Cobalt checkmark seal + subtle burst near raised thumb */}
      <div
        aria-hidden="true"
        className="absolute left-5 sm:left-7 top-4 z-10 size-11 flex items-center justify-center"
      >
        {!reducedMotion && (
          <motion.span
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: [0.75, 1.55], opacity: [0.42, 0] }}
            transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
            className="absolute inset-0 rounded-full border-2 border-brand"
          />
        )}

        {!reducedMotion && (
          <>
            <motion.span
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
              animate={{ x: -16, y: -14, opacity: [0, 0.9, 0.65], scale: 1 }}
              transition={{ duration: 0.44, delay: 0.42, ease: EDITORIAL_EASE }}
              className="absolute size-1.5 rounded-full bg-brand"
            />
            <motion.span
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
              animate={{ x: 18, y: -12, opacity: [0, 0.9, 0.6], scale: 1 }}
              transition={{ duration: 0.44, delay: 0.46, ease: EDITORIAL_EASE }}
              className="absolute size-1.5 rounded-full bg-[#B54422]"
            />
            <motion.span
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{ x: -14, y: 16, opacity: [0, 0.8, 0.5], rotate: 45 }}
              transition={{ duration: 0.46, delay: 0.48, ease: EDITORIAL_EASE }}
              className="absolute size-1.5 rounded-[1px] bg-brand/55"
            />
          </>
        )}

        <motion.div
          initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.32, delay: 0.24, ease: EDITORIAL_EASE }}
          className="relative size-10 rounded-full bg-brand border-2 border-[#FCFBFA] shadow-[0_6px_16px_rgba(27,59,111,0.22)] flex items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M 6.5 12.5 L 10.2 16.2 L 17.8 8.5"
              stroke="#FCFBFA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.32,
                delay: 0.4,
                ease: EDITORIAL_EASE,
              }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Crisp Cobalt stamp badge */}
      <motion.span
        initial={
          reducedMotion ? false : { opacity: 0, scale: 1.35, rotate: -8 }
        }
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ duration: 0.3, delay: 0.46, ease: EDITORIAL_EASE }}
        className="absolute right-4 bottom-4 z-10 inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-brand bg-[#FCFBFA] border border-brand/35 px-2.5 py-1 rounded-[5px] shadow-[0_4px_12px_rgba(20,21,19,0.08)]"
      >
        Received
      </motion.span>

      <motion.img
        src="/contact-confirmed.jpg?v=2"
        alt="Illustrated portrait of Eloho Kennedy giving a thumbs-up while holding a dossier folder"
        width={240}
        height={240}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 24, scale: 0.92, rotate: -2.5 }
        }
        animate={{ opacity: 1, y: 0, scale: 1, rotate: [0, 1.4, 0] }}
        transition={{
          duration: 0.54,
          ease: EDITORIAL_EASE,
          rotate: { duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE },
        }}
        className="h-[196px] sm:h-[212px] w-auto object-contain select-none"
      />
    </div>
  );
}

export default function ContactModal({
  btnText = 'Get in Touch',
  className,
  listenForGlobalOpen = false,
}: {
  btnText?: string | ReactNode;
  className?: string;
  listenForGlobalOpen?: boolean;
}) {
  const formId = useId();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userDetailsSchema),
    mode: 'onTouched',
  });
  const [isPending, startTransition] = useTransition();
  const [contactModal, setContactModal] = useState(false);
  const [submittedFirstName, setSubmittedFirstName] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (!listenForGlobalOpen) return;
    const onOpen = () => {
      setSubmittedFirstName(null);
      setContactModal(true);
    };
    window.addEventListener('open-contact-modal', onOpen);
    return () => window.removeEventListener('open-contact-modal', onOpen);
  }, [listenForGlobalOpen]);

  function renderContactModal(state: boolean) {
    if (isPending) return;
    setContactModal(state);
    if (!state) {
      window.setTimeout(() => setSubmittedFirstName(null), 220);
    }
  }

  async function onSubmit(data: InferType<typeof userDetailsSchema>) {
    startTransition(async () => {
      const { response, code } = await handleSendMessage({
        name: data.name,
        email: data.email,
        message: data.message,
      });
      if (code === 200) {
        const firstName = data.name.trim().split(/\s+/)[0] || '';
        setSubmittedFirstName(firstName);
        reset({ name: '', email: '', message: '' });
        return;
      }
      toast(response || 'Something went wrong. Please try again.', {
        type: 'error',
        toastId: 'contact',
      });
    });
  }

  return (
    <Dialog onOpenChange={renderContactModal} open={contactModal}>
      <DialogTrigger asChild>
        <Button
          type="button"
          className={cn('rounded-lg', className)}
          size="lg"
          variant="secondary"
        >
          {btnText}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#FCFBFA] border-[#141513]/15 text-[#141513]">
        <AnimatePresence mode="wait" initial={false}>
          {submittedFirstName !== null ? (
            <motion.div
              key="confirmation-view"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="space-y-5 pt-2"
            >
              <div className="pt-4">
                <ConfirmationCharacterStage
                  reducedMotion={prefersReducedMotion}
                />
              </div>

              <DialogHeader className="space-y-1.5 text-center pr-0 items-center">
                <DialogTitle className="font-display text-xl sm:text-2xl font-semibold text-[#141513]">
                  {submittedFirstName
                    ? `Received, ${submittedFirstName}.`
                    : 'Received.'}
                </DialogTitle>
                <DialogDescription className="text-sm text-[#4A4943] leading-relaxed max-w-xs">
                  I will get back to you within one business day.
                </DialogDescription>
              </DialogHeader>

              <DialogFooter className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 space-x-0 pt-1">
                <button
                  type="button"
                  onClick={() => setSubmittedFirstName(null)}
                  className="text-xs font-medium text-[#5A5850] hover:text-[#141513] underline underline-offset-4 py-2 text-center sm:text-left transition-colors"
                >
                  Send another note
                </button>
                <Button
                  type="button"
                  onClick={() => renderContactModal(false)}
                  className="w-full sm:w-auto bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-7 min-h-[44px] text-sm font-medium"
                >
                  Done
                </Button>
              </DialogFooter>
            </motion.div>
          ) : (
            <motion.div
              key="form-view"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <DialogHeader>
                <DialogTitle className="font-display text-xl sm:text-2xl font-semibold text-[#141513]">
                  Talk through your workflow
                </DialogTitle>
                <DialogDescription className="text-sm text-[#4A4943] leading-relaxed">
                  Describe the manual process or operational bottleneck your
                  team is dealing with. I reply within one business day with how
                  I would approach it, or let you know if a simpler tool is
                  enough.
                </DialogDescription>
              </DialogHeader>

              <form
                id={formId}
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-3.5"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor={`${formId}-name`}
                    className="text-[#141513] text-sm font-medium"
                  >
                    Full name{' '}
                    <span aria-hidden="true" className="text-[#B54422]">
                      *
                    </span>
                  </Label>
                  <Input
                    id={`${formId}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? `${formId}-name-error` : undefined
                    }
                    className="bg-[#FFFFFF] border-[#141513]/20 text-base text-[#141513] placeholder:text-[#78766E] min-h-[44px] focus-visible:ring-brand"
                    {...register('name')}
                  />
                  {errors.name && (
                    <p
                      id={`${formId}-name-error`}
                      role="alert"
                      className="text-xs font-medium text-[#B54422]"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor={`${formId}-email`}
                    className="text-[#141513] text-sm font-medium"
                  >
                    Email address{' '}
                    <span aria-hidden="true" className="text-[#B54422]">
                      *
                    </span>
                  </Label>
                  <Input
                    id={`${formId}-email`}
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? `${formId}-email-error` : undefined
                    }
                    className="bg-[#FFFFFF] border-[#141513]/20 text-base text-[#141513] placeholder:text-[#78766E] min-h-[44px] focus-visible:ring-brand"
                    {...register('email')}
                  />
                  {errors.email && (
                    <p
                      id={`${formId}-email-error`}
                      role="alert"
                      className="text-xs font-medium text-[#B54422]"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor={`${formId}-message`}
                    className="text-[#141513] text-sm font-medium"
                  >
                    What are you working on?{' '}
                    <span aria-hidden="true" className="text-[#B54422]">
                      *
                    </span>
                  </Label>
                  <Textarea
                    id={`${formId}-message`}
                    rows={3}
                    placeholder="Tell me briefly about your team and the manual workflow you want to replace."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? `${formId}-message-error` : undefined
                    }
                    className="bg-[#FFFFFF] border-[#141513]/20 text-base text-[#141513] placeholder:text-[#78766E] focus-visible:ring-brand"
                    {...register('message')}
                  />
                  {errors.message && (
                    <p
                      id={`${formId}-message-error`}
                      role="alert"
                      className="text-xs font-medium text-[#B54422]"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#5A5850] leading-relaxed">
                  Your email is only used to reply to your note.
                </p>

                <DialogFooter className="pt-2">
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full sm:w-auto bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-6 min-h-[44px] text-sm font-medium"
                  >
                    {isPending && (
                      <ReloadIcon
                        className="mr-2 h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                    )}
                    {isPending ? 'Sending...' : 'Send note'}
                  </Button>
                </DialogFooter>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
