"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar, User, CheckCircle, ChevronLeft, ChevronRight,
  ArrowRight
} from "lucide-react";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { generateTimeSlots } from "@/lib/utils";
import { BookingFormInput } from "@/lib/validations";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

const steps = [
  { id: 1, title: "Date & Time", description: "Pick your slot", icon: Calendar },
  { id: 2, title: "Details", description: "Your information", icon: User },
];

const timeSlots = generateTimeSlots(8, 20, 30);

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    getValues,
    formState: { errors },
    reset,
  } = useForm<BookingFormInput>({
    defaultValues: {
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      notes: "",
    },
  });

  const validateStep = (): boolean => {
    if (step === 1 && (!selectedDate || !selectedTime)) return false;
    if (step === 2) {
      const name = (document.getElementById("patientName") as HTMLInputElement)?.value;
      const email = (document.getElementById("patientEmail") as HTMLInputElement)?.value;
      const phone = (document.getElementById("patientPhone") as HTMLInputElement)?.value;
      if (!name || name.length < 2) return false;
      if (!email || !email.includes("@")) return false;
      if (!phone || phone.replace(/\D/g, "").length < 10) return false;
    }
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    if (step < 2) setStep(step + 1);
    if (step === 2) handleBookingSubmit();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleBookingSubmit = async () => {
    setIsSubmitting(true);
    try {
      const values = getValues();
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: values.patientName,
          patientEmail: values.patientEmail,
          patientPhone: values.patientPhone,
          date: selectedDate?.toISOString(),
          time: selectedTime,
          notes: values.notes,
        }),
      });
      if (!res.ok) throw new Error("Failed to send booking");
      setIsSubmitting(false);
      setIsSuccess(true);
      reset();
    } catch {
      setIsSubmitting(false);
      alert("Something went wrong. Please try again or call us at +91 9870350011.");
    }
  };

  if (isSuccess) {
    return (
      <PageTransition>
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-screen flex items-center">
          <div className="max-w-lg mx-auto px-4 text-center">
            <ScrollReveal>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
              </motion.div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Booking Confirmed!
              </h1>
              <p className="text-gray-600 mb-8">
                Your appointment has been booked successfully. We will send a confirmation to your email and phone shortly.
              </p>
              <div className="bg-surface rounded-2xl p-6 mb-8 text-left space-y-2 text-sm">
                <p><span className="font-medium text-gray-900">Date:</span> {selectedDate?.toLocaleDateString("en-IN")}</p>
                <p><span className="font-medium text-gray-900">Time:</span> {selectedTime}</p>
              </div>
              <Button variant="primary" size="lg" onClick={() => { setStep(1); setSelectedDate(undefined); setSelectedTime(""); setIsSuccess(false); }}>
                Book Another Appointment
              </Button>
            </ScrollReveal>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Book an <span className="text-blue-200">Appointment</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Schedule your visit in just a few simple steps
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      step > s.id
                        ? "bg-primary text-white"
                        : step === s.id
                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {step > s.id ? <CheckCircle className="h-5 w-5" /> : s.id}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xs text-gray-500">{s.description}</div>
                    <div
                      className={`text-sm font-semibold ${
                        step >= s.id ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      {s.title}
                    </div>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`w-12 sm:w-20 h-0.5 mx-2 sm:mx-4 transition-colors duration-300 ${
                      step > s.id ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="bg-surface rounded-3xl p-8 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Date & Time</h2>
                    <p className="text-gray-600 mb-6">Pick your preferred appointment slot.</p>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <DayPicker
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={[{ before: new Date() }, { dayOfWeek: [3] }]}
                          className="!m-0"
                        />
                        <p className="text-xs text-gray-500 mt-2">
                          Open Mon–Sun: 8:00 AM – 8:00 PM (Closed on Wednesdays)
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Available Time Slots</h3>
                        {selectedDate ? (
                          <div className="grid grid-cols-2 gap-2">
                            {timeSlots.map((time) => (
                              <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all duration-200 ${
                                  selectedTime === time
                                    ? "border-primary bg-primary text-white"
                                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                                }`}
                              >
                                {new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
                                  hour: "numeric",
                                  minute: "2-digit",
                                })}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-sm">Please select a date first.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Details</h2>
                    <p className="text-gray-600 mb-6">Please provide your contact information.</p>
                    <div className="space-y-5">
                      <Input
                        id="patientName"
                        label="Full Name"
                        placeholder="Enter your full name"
                        {...register("patientName")}
                      />
                      <Input
                        id="patientEmail"
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        {...register("patientEmail")}
                      />
                      <Input
                        id="patientPhone"
                        label="Phone Number"
                        type="tel"
                        placeholder="Enter your phone number"
                        {...register("patientPhone")}
                      />
                      <Textarea
                        label="Notes (Optional)"
                        placeholder="Any additional information or concerns..."
                        rows={3}
                        {...register("notes")}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="ghost"
                size="lg"
                onClick={prevStep}
                disabled={step === 1}
              >
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={nextStep}
                loading={isSubmitting}
              >
                {step < 2 ? (
                  <>
                    Continue <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                ) : isSubmitting ? (
                  "Booking..."
                ) : (
                  <>
                    Confirm Booking <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}