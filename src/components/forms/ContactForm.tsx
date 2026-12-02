import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const contactSchema = z.object({
  businessName: z.string().optional(),
  contactName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  address: z.string().optional(),
  comments: z.string().min(10, 'Please include a message (at least 10 characters)'),
});

type ContactValues = z.infer<typeof contactSchema>;

export const ContactForm: React.FC<{ recipientEmail?: string }> = ({
  recipientEmail = 'JimValley@Comcast.net',
}) => {
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactValues) => {
    setSubmitted(data);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#737B4B]/40 bg-[#FCFAF3] p-6 space-y-3">
        <div className="flex items-center gap-2.5 text-[#174B55]">
          <CheckCircle2 className="h-6 w-6 text-[#4D8B55]" />
          <h3 className="font-serif text-xl font-semibold">Inquiry Prepared</h3>
        </div>
        <p className="text-sm text-[#29251F]">
          Thank you, <strong>{submitted.contactName}</strong>. Your message has been validated.
        </p>
        <p className="text-xs text-[#746E63] leading-relaxed">
          Note: Direct email delivery requires backend/email service integration. To send your
          message immediately, email{' '}
          <a href={`mailto:${recipientEmail}`} className="font-medium text-[#174B55] underline">
            {recipientEmail}
          </a>
          .
        </p>
        <Button type="button" variant="outline" size="sm" onClick={() => setSubmitted(null)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contactName">Contact Name *</Label>
          <Input id="contactName" placeholder="Your full name" {...register('contactName')} />
          {errors.contactName && (
            <p className="text-xs text-red-700">{errors.contactName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="businessName">School / Organization (optional)</Label>
          <Input id="businessName" placeholder="School or organization" {...register('businessName')} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
          {errors.email && <p className="text-xs text-red-700">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" type="tel" placeholder="(555) 123-4567" {...register('phone')} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="address">City / Address (optional)</Label>
        <Input id="address" placeholder="City, State / Country" {...register('address')} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="comments">Comments or Questions *</Label>
        <Textarea
          id="comments"
          placeholder="Write your message for Jim Valley..."
          {...register('comments')}
        />
        {errors.comments && <p className="text-xs text-red-700">{errors.comments.message}</p>}
      </div>

      <Button type="submit" variant="default" size="lg" className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        <span>Submit Message</span>
      </Button>
    </form>
  );
};
