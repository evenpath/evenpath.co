// src/components/scheduling-dialog.tsx
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSchedulingStore } from '@/hooks/use-scheduling-store';
import { useToast } from '@/hooks/use-toast';
import { Clock, ArrowRight, User, Mail, PartyPopper, Calendar as CalendarIcon } from 'lucide-react';
import { add, format, addDays } from 'date-fns';
import { saveBookingToFirestore } from '@/ai/flows/save-booking-to-firestore';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { cn } from '@/lib/utils';

type Step = 'schedule' | 'details' | 'confirmed';

export default function SchedulingDialog() {
  const { isOpen, setIsOpen } = useSchedulingStore();
  const [step, setStep] = useState<Step>('schedule');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const today = new Date();
  const twoWeeksFromNow = addDays(today, 14);

  const resetState = () => {
    setStep('schedule');
    setSelectedDate(new Date());
    setSelectedTime(null);
    setUserInfo({ name: '', email: '' });
    setIsLoading(false);
  };
  
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Delay reset to allow closing animation to finish
      setTimeout(resetState, 300);
    }
  }

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    if (date < new Date(new Date().setDate(new Date().getDate() - 1))) {
      return;
    }
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleNextStep = () => {
    if (!selectedDate || !selectedTime) {
      toast({
        variant: 'destructive',
        title: 'Incomplete Selection',
        description: 'Please select both a date and a time.',
      });
      return;
    }
    setStep('details');
  };

  const handleBooking = async () => {
    if (!userInfo.name || !userInfo.email) {
       toast({
        variant: 'destructive',
        title: 'Incomplete Information',
        description: 'Please enter your name and email.',
      });
      return;
    }
    setIsLoading(true);
    try {
      const bookingDateTime = add(selectedDate!, { hours: parseInt(selectedTime!.split(':')[0]), minutes: parseInt(selectedTime!.split(':')[1]) });
      
      const result = await saveBookingToFirestore({
        name: userInfo.name,
        email: userInfo.email,
        bookingDateTime: bookingDateTime.toISOString(),
      });

      if (result.success) {
        setStep('confirmed');
      } else {
        throw new Error('Failed to save booking.');
      }

    } catch (error) {
      console.error('Booking error:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem saving your booking. Please try again.',
      });
    } finally {
        setIsLoading(false);
    }
  };

  const generateTimeSlots = () => {
    const slots = [];
    // 9 AM to 5 PM (17:00)
    for (let i = 9; i < 17; i++) {
        if (i !== 12) { // Exclude 12 PM
            slots.push(`${i}:00`);
            slots.push(`${i}:30`);
        }
    }
    return slots;
  };
  const timeSlots = generateTimeSlots();
  
  const getBookingDateTimeFormatted = () => {
    if (!selectedDate || !selectedTime) return '';
    const bookingDateTime = add(selectedDate, { hours: parseInt(selectedTime.split(':')[0]), minutes: parseInt(selectedTime.split(':')[1]) });
    return format(bookingDateTime, "MMMM do, yyyy 'at' h:mm a");
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[800px] p-0">
        {step === 'schedule' && (
            <div className="flex flex-col md:grid md:grid-cols-2">
                <div className="p-6 md:p-8 flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">Schedule a Consultation</DialogTitle>
                        <DialogDescription className="text-gray-600">
                            Select a date in the next 2 weeks.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 flex justify-center">
                        <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDateSelect}
                            disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1)) || date.getDay() === 0 || date.getDay() === 6}
                            fromDate={today}
                            toDate={twoWeeksFromNow}
                            className="rounded-md"
                        />
                    </div>
                     <div className="mt-auto pt-4 border-t border-gray-100">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full text-gray-600">
                            Need a different date?
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDateSelect}
                            disabled={(date) => date < twoWeeksFromNow || date.getDay() === 0 || date.getDay() === 6}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                </div>
                <div className="p-6 md:p-8 bg-gray-50 border-t md:border-t-0 md:border-l border-gray-200 flex flex-col">
                    <h3 className="font-semibold text-lg mb-4 text-gray-800">Available Times for <br/> <span className="text-blue-600">{selectedDate ? format(selectedDate, "MMMM do, yyyy") : "your selected date"}</span></h3>
                    {selectedDate ? (
                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-3 overflow-y-auto pr-2 max-h-[180px] md:max-h-full">
                        {timeSlots.map((time) => (
                            <Button
                            key={time}
                            variant={selectedTime === time ? 'default' : 'outline'}
                            className="w-full justify-center items-center gap-2"
                            onClick={() => handleTimeSelect(time)}
                            >
                            <Clock size={14} />
                            {format(add(new Date(), { hours: parseInt(time.split(':')[0]), minutes: parseInt(time.split(':')[1]) }), "h:mm a")}
                            </Button>
                        ))}
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500">
                            Please select a date first.
                        </div>
                    )}
                    <DialogFooter className="mt-6 pt-6 border-t border-gray-200 sm:justify-between w-full">
                        <Button onClick={() => handleOpenChange(false)} variant="ghost" className="w-full sm:w-auto">Cancel</Button>
                        <Button onClick={handleNextStep} disabled={!selectedDate || !selectedTime} className="bg-gray-900 hover:bg-gray-800 text-white group w-full sm:w-auto">
                            Next
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </DialogFooter>
                </div>
            </div>
        )}
        {step === 'details' && (
            <div className="p-8">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">Your Information</DialogTitle>
                    <DialogDescription className="text-gray-600">
                        Please provide your details to confirm the booking for <span className="font-semibold text-gray-800">{getBookingDateTimeFormatted()}</span>.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-8 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">
                            <User className="inline-block mr-2 h-4 w-4" /> Name
                        </Label>
                        <Input id="name" placeholder="John Doe" value={userInfo.name} onChange={(e) => setUserInfo({...userInfo, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">
                            <Mail className="inline-block mr-2 h-4 w-4" /> Email
                        </Label>
                        <Input id="email" type="email" placeholder="john.doe@example.com" value={userInfo.email} onChange={(e) => setUserInfo({...userInfo, email: e.target.value})} />
                    </div>
                </div>
                <DialogFooter className="mt-6 pt-6 border-t border-gray-200">
                    <Button onClick={() => setStep('schedule')} variant="ghost">Back</Button>
                    <Button onClick={handleBooking} disabled={isLoading} className="bg-gray-900 hover:bg-gray-800 text-white group">
                        {isLoading ? 'Booking...' : 'Confirm Booking'}
                        {!isLoading && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                    </Button>
                </DialogFooter>
            </div>
        )}
        {step === 'confirmed' && (
             <div className="p-12 text-center flex flex-col items-center">
                <DialogHeader>
                    <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <PartyPopper className="h-8 w-8 text-green-600" />
                    </div>
                    <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</DialogTitle>
                    <DialogDescription className="text-gray-600 max-w-sm mx-auto">
                        Your consultation for <span className="font-semibold text-gray-800">{getBookingDateTimeFormatted()}</span> is scheduled. We've sent a confirmation to <span className="font-semibold text-gray-800">{userInfo.email}</span>.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-8 sm:justify-center">
                    <Button onClick={() => handleOpenChange(false)} className="bg-gray-900 hover:bg-gray-800 text-white">
                        Done
                    </Button>
                </DialogFooter>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
