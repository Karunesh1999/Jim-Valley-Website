import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalendarCheck2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const bookingSchema = z.object({
  program: z.string().min(1, 'Please select a program'),
  eventType: z.string().min(1, 'Please select an event type'),
  organizationName: z.string().min(2, 'School or organization name is required'),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  eventLocation: z.string().min(2, 'Event location is required'),
  preferredDate: z.string().min(1, 'Please choose a preferred date'),
  participants: z.string().min(1, 'Please enter estimated participants'),
  message: z.string().optional(),
});

type BookingValues = z.infer<typeof bookingSchema>;

const PROGRAM_OPTIONS = [
  'School Assembly',
  'School Workshop',
  'Family Concert',
  'Educational Conference',
  'Live Music Performance',
  'General Inquiry',
];

const EVENT_TYPE_OPTIONS = [
  'One-Day School Program',
  'Week-Long Residency',
  'Evening Family Concert',
  'Keynote / Educator Workshop',
  'Jim Valley Project Band Concert',
  'Solo Folk-Rock Performance',
];

export const BookingForm: React.FC = () => {
  const [submitted, setSubmitted] = useState<BookingValues | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      program: '',
      eventType: '',
    },
  });

  const onSubmit = (data: BookingValues) => {
    setSubmitted(data);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#737B4B]/40 bg-[#FCFAF3] p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-[#174B55]">
          <CalendarCheck2 className="h-6 w-6 text-[#4D8B55]" />
          <h3 className="font-serif text-2xl font-semibold">Booking Request Ready</h3>
        </div>
        <p className="text-sm text-[#29251F] leading-relaxed">
          Thank you, <strong>{submitted.contactPerson}</strong> ({submitted.organizationName}). Your
          inquiry for <strong>{submitted.program}</strong> ({submitted.eventType}) on{' '}
          <strong>{submitted.preferredDate}</strong> has been validated.
        </p>
        <p className="text-xs text-[#746E63] leading-relaxed">
          <strong>Important:</strong> Submitting this form does not automatically confirm a booking
          date. Actual email delivery requires backend/email service integration. Please also reach
          out directly via{' '}
          <a href="mailto:rainbowplanet@comcast.net" className="underline text-[#174B55]">
            rainbowplanet@comcast.net
          </a>{' '}
          (Rainbow Planet) or{' '}
          <a href="mailto:JimValley@Comcast.net" className="underline text-[#174B55]">
            JimValley@Comcast.net
          </a>{' '}
          (Concerts &amp; JVP).
        </p>
        <Button type="button" variant="outline" size="sm" onClick={() => setSubmitted(null)}>
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Program Selection *</Label>
          <Controller
            control={control}
            name="program"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger aria-label="Program Selection">
                  <SelectValue placeholder="Select a program..." />
                </SelectTrigger>
                <SelectContent>
                  {PROGRAM_OPTIONS.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.program && <p className="text-xs text-red-700">{errors.program.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Event Format / Type *</Label>
          <Controller
            control={control}
            name="eventType"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger aria-label="Event Type">
                  <SelectValue placeholder="Select event format..." />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.eventType && <p className="text-xs text-red-700">{errors.eventType.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="organizationName">School or Organization Name *</Label>
          <Input
            id="organizationName"
            placeholder="e.g. McNary Elementary School"
            {...register('organizationName')}
          />
          {errors.organizationName && (
            <p className="text-xs text-red-700">{errors.organizationName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contactPerson">Contact Person *</Label>
          <Input id="contactPerson" placeholder="Your full name" {...register('contactPerson')} />
          {errors.contactPerson && (
            <p className="text-xs text-red-700">{errors.contactPerson.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="bookingEmail">Email *</Label>
          <Input id="bookingEmail" type="email" placeholder="you@school.edu" {...register('email')} />
          {errors.email && <p className="text-xs text-red-700">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="bookingPhone">Phone *</Label>
          <Input id="bookingPhone" type="tel" placeholder="(555) 234-5678" {...register('phone')} />
          {errors.phone && <p className="text-xs text-red-700">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="eventLocation">Event Location *</Label>
          <Input id="eventLocation" placeholder="City, State / Country" {...register('eventLocation')} />
          {errors.eventLocation && (
            <p className="text-xs text-red-700">{errors.eventLocation.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="preferredDate">Preferred Date *</Label>
          <Input id="preferredDate" type="date" {...register('preferredDate')} />
          {errors.preferredDate && (
            <p className="text-xs text-red-700">{errors.preferredDate.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="participants">Est. Participants *</Label>
          <Input id="participants" type="number" min={1} placeholder="e.g. 250" {...register('participants')} />
          {errors.participants && (
            <p className="text-xs text-red-700">{errors.participants.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="bookingMessage">Additional Details</Label>
        <Textarea
          id="bookingMessage"
          placeholder="Tell us about your school, audience age group, or event goals..."
          {...register('message')}
        />
      </div>

      <Button type="submit" variant="amber" size="lg" className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        <span>Request Booking Information</span>
      </Button>
    </form>
  );
};
