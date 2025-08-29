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
import { useSchedulingStore } from '@/hooks/use-scheduling-store';
import { useToast } from '@/hooks/use-toast';
import { Clock, ArrowRight } from 'lucide-react';
import { add, format } from 'date-fns';

export default function SchedulingDialog() {
  const { isOpen, setIsOpen } = useSchedulingStore();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { toast } = useToast();

  const handleDateSelect = (date: Date | undefined) => {
    // Prevent selecting past dates
    if (date && date < new Date()) {
      return;
    }
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast({
        variant: 'destructive',
        title: 'Incomplete Selection',
        description: 'Please select both a date and a time to book.',
      });
      return;
    }
    
    const bookingDateTime = format(add(selectedDate, { hours: parseInt(selectedTime.split(':')[0]), minutes: parseInt(selectedTime.split(':')[1]) }), "MMMM do, yyyy 'at' h:mm a");

    toast({
      title: 'Booking Confirmed!',
      description: `Your consultation is scheduled for ${bookingDateTime}. We'll send a confirmation email shortly.`,
    });

    // Reset and close
    setIsOpen(false);
    setSelectedDate(new Date());
    setSelectedTime(null);
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let i = 9; i <= 17; i++) {
        if (i !== 12) { // Skip lunch hour
            slots.push(`${i}:00`);
            slots.push(`${i}:30`);
        }
    }
    return slots;
  };
  const timeSlots = generateTimeSlots();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">Schedule a Consultation</DialogTitle>
                    <DialogDescription className="text-gray-600">
                        Select a date and time that works best for you.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-8 flex justify-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateSelect}
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1)) || date.getDay() === 0 || date.getDay() === 6} // Disable past dates, weekends
                        className="rounded-md"
                    />
                </div>
            </div>
            <div className="p-8 bg-gray-50 border-l border-gray-200 flex flex-col">
                <h3 className="font-semibold text-lg mb-4 text-gray-800">Available Times</h3>
                {selectedDate ? (
                    <div className="flex-1 grid grid-cols-2 gap-3 overflow-y-auto pr-2">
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
                <DialogFooter className="mt-6 pt-6 border-t border-gray-200">
                    <Button onClick={() => setIsOpen(false)} variant="ghost">Cancel</Button>
                    <Button onClick={handleBooking} disabled={!selectedDate || !selectedTime} className="bg-gray-900 hover:bg-gray-800 text-white group">
                        Confirm Booking
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </DialogFooter>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
