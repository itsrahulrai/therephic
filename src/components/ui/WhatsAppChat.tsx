"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";

const WHATSAPP_NUMBER = "919870350011";
const WHATSAPP_MESSAGE = "Hello! I'd like to book an appointment.";

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const openWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: isOpen 
            ? "0 0 30px rgba(37, 211, 102, 0.5), 0 8px 30px rgba(0, 0, 0, 0.2)" 
            : "0 4px 20px rgba(37, 211, 102, 0.4)" 
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)" }}
      >
        <img 
          src="/whatsapp.png" 
          alt="WhatsApp" 
          className="w-8 h-8" 
        />
      </motion.button>

      {/* Chat Preview Bubble */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed bottom-24 right-6 z-[9998] w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#25D366] to-[#128C7E] p-4 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <img src="/whatsapp.png" alt="WhatsApp" className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">THEREPHIC Physiotherapy</h3>
                  <p className="text-white/80 text-sm">Typically replies within minutes</p>
                </div>
              </div>
            </div>

            {/* Message Preview */}
            <div className="p-4 space-y-3">
              <div className="bg-gray-50 rounded-2xl p-4 max-w-[80%]">
                <p className="text-gray-700 text-sm leading-relaxed">
                  Hello! 👋 Welcome to Therephic Physiotherapy Centre. How can we help you today?
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>Online now</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="border-t border-gray-100 p-3 space-y-2">
              <button
                onClick={openWhatsApp}
                className="w-full flex items-center gap-3 px-4 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#128C7E] transition-colors"
              >
                <Send className="w-4 h-4" />
                Start Chat on WhatsApp
              </button>
              <p className="text-center text-xs text-gray-500">
                You&apos;ll be redirected to WhatsApp
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9997] bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}