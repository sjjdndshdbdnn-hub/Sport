import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, Send } from 'lucide-react';

const WHATSAPP_NUMBER = '919822386638';
const WHATSAPP_DISPLAY = '+91 98223 86638';

interface FloatingWhatsAppProps {
  onOpenBooking: () => void;
}

export function FloatingWhatsApp({ onOpenBooking }: FloatingWhatsAppProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');

  const encodedMessage = encodeURIComponent(
    note.trim() || 'Hello FORTE MindSport, I would like to enquire about a sports psychology consultation.'
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-5 z-40 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            role="dialog"
            aria-label="WhatsApp consultation enquiry"
          >
            {/* Header */}
            <div className="bg-[#075E54] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-heading font-bold text-lg leading-tight tracking-wide">
                  FORTE MindSport
                </div>
                <div className="text-xs text-white/80">
                  WhatsApp · {WHATSAPP_DISPLAY}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp panel"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#F1F5FA] space-y-3">
              <div className="bg-white rounded-xl rounded-tl-sm p-3.5 shadow-sm border border-slate-200/80 text-sm text-slate-700">
                <p className="prose-copy">
                  Hello! Interested in sports psychology sessions for Athletes, Parents, or Coaches? Write a quick note below to chat directly on WhatsApp or open the consultation form.
                </p>
              </div>

              <div className="space-y-2.5">
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type your message (e.g. Online consultation enquiry)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#25D366] text-slate-900 text-sm resize-none"
                />

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-md shadow-[#25D366]/20 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1746A2] hover:bg-[#11337b] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Open Full Booking Form
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl shadow-[#25D366]/35 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2] focus-visible:ring-offset-2 cursor-pointer"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-7 h-7"
            aria-hidden="true"
          >
            <path d="M16.002 3.2C8.933 3.2 3.2 8.932 3.2 16c0 2.256.59 4.46 1.71 6.404L3.09 29.05l6.81-1.786A12.74 12.74 0 0 0 16.002 28.8C23.07 28.8 28.8 23.068 28.8 16S23.07 3.2 16.002 3.2Zm0 23.438a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-4.041 1.06 1.079-3.94-.253-.403A10.59 10.59 0 0 1 5.36 16c0-5.868 4.773-10.64 10.642-10.64 5.867 0 10.638 4.772 10.638 10.64 0 5.868-4.77 10.638-10.638 10.638Zm5.837-7.968c-.32-.16-1.893-.934-2.186-1.04-.294-.107-.507-.16-.72.16-.214.32-.827 1.04-1.014 1.254-.187.213-.374.24-.694.08-.32-.16-1.351-.498-2.573-1.588-.951-.848-1.593-1.896-1.78-2.216-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.214-.32.32-.533.107-.214.054-.4-.027-.56-.08-.16-.72-1.735-.987-2.375-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.293.32-1.12 1.094-1.12 2.668 0 1.574 1.147 3.095 1.307 3.309.16.213 2.257 3.446 5.468 4.832.764.33 1.36.527 1.825.675.767.244 1.464.21 2.016.127.615-.092 1.893-.774 2.16-1.522.266-.747.266-1.387.186-1.52-.08-.134-.293-.214-.613-.374Z" />
          </svg>
        )}
      </button>
    </>
  );
}
