import React from 'react';
import { Instagram } from 'lucide-react';

interface FloatingInstagramProps {
  url: string;
  handle: string;
}

export function FloatingInstagram({ url, handle }: FloatingInstagramProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow ${handle} on Instagram`}
      title={`Instagram (${handle})`}
      className="fixed bottom-5 left-5 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-xl shadow-[#DD2A7B]/30 flex items-center justify-center transition-all duration-200 hover:scale-105 hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2] focus-visible:ring-offset-2"
    >
      <Instagram className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
