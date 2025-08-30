// src/components/scheduling-dialog.tsx
'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSchedulingStore } from '@/hooks/use-scheduling-store';
import { useToast } from '@/hooks/use-toast';
import {
  Clock,
  ArrowRight,
  User,
  Mail,
  PartyPopper,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  add,
  format,
  startOfWeek,
  eachDayOfInterval,
  isToday,
  isPast,
  isSameDay,
  addDays,
  subDays,
} from 'date-fns';
import { saveBookingToFirestore } from '@/ai/flows/save-booking-to-firestore';
import { cn } from '@/lib/utils';

type Step = 'schedule' | 'details' | 'confirmed';

const timeSlots = {
    Morning: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30'],
    Afternoon: ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
    Evening: [],
  };
  

export default function SchedulingDialog() {
  const { isOpen, setIsOpen } = useSchedulingStore();
  const [step, setStep] = useState<Step>('schedule');
  const [currentDate, setCurrentDate] = useState(new Date()); // For week navigation
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const weekStartsOn = 1; // Monday

  const week = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn });
    const end = addDays(start, 6);
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const resetState = () => {
    setStep('schedule');
    setCurrentDate(new Date());
    setSelectedDate(new Date());
    setSelectedTime(null);
    setUserInfo({ name: '', email: '' });
    setIsLoading(false);
  };
  
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setTimeout(resetState, 300);
    }
  }

  const handleDateSelect = (date: Date) => {
    if (isPast(date) && !isToday(date)) return;
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };
  
  const goToNextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };
  
  const goToPreviousWeek = () => {
    const firstDayOfCurrentWeek = startOfWeek(currentDate, { weekStartsOn });
    if (isPast(subDays(firstDayOfCurrentWeek, 1))) return;
    setCurrentDate(subDays(currentDate, 7));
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
    if (!selectedDate || !selectedTime) return;

    setIsLoading(true);
    try {
      const bookingDateTime = add(selectedDate, { hours: parseInt(selectedTime!.split(':')[0]), minutes: parseInt(selectedTime!.split(':')[1]) });
      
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
  
  const getBookingDateTimeFormatted = () => {
    if (!selectedDate || !selectedTime) return '';
    const bookingDateTime = add(selectedDate, { hours: parseInt(selectedTime.split(':')[0]), minutes: parseInt(selectedTime.split(':')[1]) });
    return format(bookingDateTime, "MMMM do, yyyy 'at' h:mm a");
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0">
        {step === 'schedule' && (
            <div className="flex flex-col">
                <div className="p-6">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">Schedule a Consultation</DialogTitle>
                        <DialogDescription className="text-gray-600">
                           Select a date and time for your call. All times are in your local timezone.
                        </DialogDescription>
                    </DialogHeader>
                </div>
                <div className='px-6'>
                    <div className="flex items-center justify-between mb-4">
                        <Button variant="ghost" size="icon" onClick={goToPreviousWeek} disabled={isPast(subDays(startOfWeek(currentDate, {weekStartsOn}), 1))}>
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <h3 className="font-semibold text-md text-gray-800">
                           {format(currentDate, "MMMM yyyy")}
                        </h3>
                        <Button variant="ghost" size="icon" onClick={goToNextWeek}>
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                        {week.map(day => (
                            <button 
                                key={day.toString()} 
                                onClick={() => handleDateSelect(day)}
                                disabled={(isPast(day) && !isSameDay(day, today)) || day.getDay() === 0 || day.getDay() === 6}
                                className={cn(
                                    "text-center p-2 rounded-lg transition-colors",
                                    "disabled:opacity-40 disabled:cursor-not-allowed",
                                    !isPast(day) || isSameDay(day, today) ? "hover:bg-gray-100" : "",
                                    selectedDate && isSameDay(day, selectedDate) && "bg-gray-900 text-white hover:bg-gray-800"
                                )}
                            >
                                <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700">{format(day, 'E')}</p>
                                <p className="text-lg font-semibold mt-1">{format(day, 'd')}</p>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="p-6 pt-4 mt-2 bg-gray-50/70 border-t border-gray-200 flex flex-col max-h-[300px] overflow-y-auto">
                    {Object.entries(timeSlots).map(([period, slots]) => (
                        slots.length > 0 && (
                             <div key={period} className="mb-4 last:mb-0">
                                <h4 className="font-semibold text-md mb-3 text-gray-800">{period}</h4>
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                {slots.map((time) => (
                                    <Button
                                        key={time}
                                        variant={selectedTime === time ? 'default' : 'outline'}
                                        className={cn(
                                            "w-full justify-center items-center h-10 transition-colors",
                                            selectedTime === time && "bg-gray-900 text-white hover:bg-gray-800"
                                        )}
                                        onClick={() => handleTimeSelect(time)}
                                        >
                                        {format(new Date(`1970-01-01T${time}:00`), "h:mm a")}
                                    </Button>
                                ))}
                                </div>
                            </div>
                        )
                    ))}
                </div>
                 <DialogFooter className="p-6 pt-4 border-t border-gray-100 sm:justify-between w-full flex-row">
                    <Button onClick={() => handleOpenChange(false)} variant="ghost" className="w-full sm:w-auto">Cancel</Button>
                    <Button onClick={handleNextStep} disabled={!selectedDate || !selectedTime} className="bg-gray-900 hover:bg-gray-800 text-white group w-full sm:w-auto">
                        Next
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </DialogFooter>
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
