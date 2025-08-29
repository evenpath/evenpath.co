'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitInquiry } from '@/app/actions';
import React from 'react';
import { ArrowRight } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  company: z.string().optional(),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(500, { message: 'Message must not exceed 500 characters.' }),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitInquiry(values);
      if (result.success) {
        toast({
          title: 'Inquiry Sent!',
          description: "Thank you for reaching out. We'll be in touch soon.",
        });
        form.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">NAME</FormLabel>
                  <FormControl>
                    <Input placeholder="" {...field} className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors rounded-none focus-visible:ring-0 focus-visible:ring-offset-0" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">EMAIL</FormLabel>
                  <FormControl>
                    <Input placeholder="" {...field} className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors rounded-none focus-visible:ring-0 focus-visible:ring-offset-0" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">COMPANY</FormLabel>
                  <FormControl>
                    <Input placeholder="" {...field} className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors rounded-none focus-visible:ring-0 focus-visible:ring-offset-0" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm text-blue-800/50 mb-4 tracking-widest font-light">MESSAGE</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder=""
                      className="w-full px-0 py-6 bg-transparent border-0 border-b-2 border-slate-200 text-blue-950 text-xl font-extralight focus:outline-none focus:border-blue-950 transition-colors resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="group inline-flex items-center bg-blue-950 text-white px-16 py-8 text-xl font-light tracking-wide hover:bg-blue-900 transition-all duration-300 rounded-none" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'SUBMIT INQUIRY'}
              <ArrowRight className="ml-4 group-hover:translate-x-1 transition-transform" size={24} />
            </Button>
          </form>
        </Form>
  );
}
