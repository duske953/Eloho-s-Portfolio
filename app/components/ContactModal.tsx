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

  useEffect(() => {
    if (!listenForGlobalOpen) return;
    const onOpen = () => setContactModal(true);
    window.addEventListener('open-contact-modal', onOpen);
    return () => window.removeEventListener('open-contact-modal', onOpen);
  }, [listenForGlobalOpen]);

  function renderContactModal(state: boolean) {
    if (isPending) return;
    setContactModal(state);
  }

  async function onSubmit(data: InferType<typeof userDetailsSchema>) {
    startTransition(async () => {
      const { response, code } = await handleSendMessage({
        name: data.name,
        email: data.email,
        message: data.message,
      });
      if (code === 200) {
        reset({ name: '', email: '', message: '' });
        setContactModal(false);
        toast('Message received. I will get back to you within a day.', {
          type: 'success',
          toastId: 'contact',
        });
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
        <DialogHeader>
          <DialogTitle className="font-display text-xl sm:text-2xl font-semibold text-[#141513]">
            Start a conversation
          </DialogTitle>
          <DialogDescription className="text-sm text-[#4A4943] leading-relaxed">
            Tell me about the role, team, or manual process you are working on.
            I reply within one business day.
          </DialogDescription>
        </DialogHeader>

        <form
          id={formId}
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-3.5"
        >
          <div className="space-y-1.5">
            <Label htmlFor={`${formId}-name`} className="text-[#141513] text-sm font-medium">
              Full name <span aria-hidden="true" className="text-[#B54422]">*</span>
            </Label>
            <Input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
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
            <Label htmlFor={`${formId}-email`} className="text-[#141513] text-sm font-medium">
              Email address <span aria-hidden="true" className="text-[#B54422]">*</span>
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
              aria-describedby={errors.email ? `${formId}-email-error` : undefined}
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
            <Label htmlFor={`${formId}-message`} className="text-[#141513] text-sm font-medium">
              What are you working on?{' '}
              <span aria-hidden="true" className="text-[#B54422]">*</span>
            </Label>
            <Textarea
              id={`${formId}-message`}
              rows={3}
              placeholder="Tell me briefly about the role, team, or workflow you want to discuss."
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
            Your email is only used to reply to your message.
          </p>

          <DialogFooter className="pt-2">
            <Button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto bg-brand hover:bg-brand-deep text-[#FCFBFA] rounded-full px-6 min-h-[44px] text-sm font-medium"
            >
              {isPending && (
                <ReloadIcon className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              {isPending ? 'Sending...' : 'Send message'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
