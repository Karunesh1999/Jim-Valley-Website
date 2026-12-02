import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().optional(),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export const NewsletterForm: React.FC<{ variant?: 'light' | 'dark' }> = ({ variant = 'dark' }) => {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = (data: NewsletterValues) => {
    setSubmittedEmail(data.email);
    reset();
  };

  if (submittedEmail) {
    return (
      <div
        className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
          variant === 'dark'
            ? 'border-[#D5AD62]/40 bg-[#235F68]/60 text-[#FCFAF3]'
            : 'border-[#737B4B]/40 bg-[#FCFAF3] text-[#29251F]'
        }`}
      >
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D5AD62] mt-0.5" />
        <div>
          <p className="font-semibold">Thank you for your interest, {submittedEmail}!</p>
          <p className="text-xs opacity-85 mt-1">
            Note: Mailing list delivery requires backend/Constant Contact integration. You can also write directly to{' '}
            <a href="mailto:JimValley@Comcast.net" className="underline">
              JimValley@Comcast.net
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="flex-1">
          <Input
            type="email"
            placeholder="Enter your email for music & tour news..."
            aria-label="Email address for newsletter"
            className={
              variant === 'dark'
                ? 'bg-[#FCFAF3] text-[#29251F] border-[#D5AD62]/40'
                : ''
            }
            {...register('email')}
          />
        </div>
        <Button type="submit" variant="amber" className="shrink-0">
          <Mail className="h-4 w-4" />
          <span>Join Mailing List</span>
        </Button>
      </div>
      {errors.email && (
        <p className="text-xs text-[#D5AD62] font-medium">{errors.email.message}</p>
      )}
    </form>
  );
};
