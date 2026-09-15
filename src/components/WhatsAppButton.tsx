"use client";

import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  service: string;
  whatsappMessage?: string;
  phone?: string;
}

export default function WhatsAppButton({
  service,
  whatsappMessage,
  phone = '9779766866032',
}: WhatsAppButtonProps) {
  const defaultText = `Hello BolteK, I am interested in your ${service} service. Please provide more details.`;
  const messageText = whatsappMessage || defaultText;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(messageText)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp about ${service}`}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-[#25D366] text-white font-heading font-semibold text-xs sm:text-sm rounded-full shadow-lg hover:shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 transform hover:scale-105 group border border-white/20"
      style={{
        boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
      }}
    >
      <div className="relative flex items-center justify-center">
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white transition-transform group-hover:rotate-12" />
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
        </span>
      </div>
      <span className="hidden xs:inline sm:inline tracking-wide">Inquire on WhatsApp</span>
    </a>
  );
}
