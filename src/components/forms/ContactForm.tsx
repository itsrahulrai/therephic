"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, Loader2, Mail, CheckCircle } from "lucide-react";
import { contactFormSchema, ContactFormInput } from "@/lib/validations";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { staggerItemVariants } from "@/components/motion/StaggerGroup";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormInput) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Contact form submitted:", data);
    reset();
  };

  if (isSubmitSuccessful) {
    return (
      <ScrollReveal>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
        >
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-800 mb-2">Message Sent!</h3>
          <p className="text-green-600">
            Thank you for reaching out. We will get back to you within 24 hours.
          </p>
        </motion.div>
      </ScrollReveal>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid sm:grid-cols-2 gap-6">
        <motion.div variants={staggerItemVariants}>
          <Input
            label="Your Name"
            placeholder="Enter your full name"
            error={errors.name?.message}
            {...register("name")}
          />
        </motion.div>
        <motion.div variants={staggerItemVariants}>
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register("email")}
          />
        </motion.div>
      </div>

      <motion.div variants={staggerItemVariants}>
        <Input
          label="Phone Number"
          type="tel"
          placeholder="Enter your phone number"
          error={errors.phone?.message}
          leftIcon={<Mail className="h-4 w-4" />}
          {...register("phone")}
        />
      </motion.div>

      <motion.div variants={staggerItemVariants}>
        <Input
          label="Subject"
          placeholder="What is this about?"
          error={errors.subject?.message}
          {...register("subject")}
        />
      </motion.div>

      <motion.div variants={staggerItemVariants}>
        <Textarea
          label="Message"
          placeholder="Tell us how we can help you..."
          rows={5}
          error={errors.message?.message}
          {...register("message")}
        />
      </motion.div>

      <motion.div variants={staggerItemVariants}>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Sending..." : "Send Message"}
          {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
        </Button>
      </motion.div>
    </form>
  );
}