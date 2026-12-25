"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/config/brand";

export function WhatsAppButton() {
  const pathname = usePathname();

  // Build a context-aware pre-filled message based on current route
  let context = "Sea View Tours & Travel";
  if (pathname?.startsWith("/fleet/")) {
    const slug = pathname.split("/fleet/")[1]?.replace(/-/g, " ");
    if (slug) context = `the ${slug}`;
  } else if (pathname?.startsWith("/tours/")) {
    const slug = pathname.split("/tours/")[1]?.replace(/-/g, " ");
    if (slug) context = `the ${slug}`;
  } else if (pathname === "/fleet") {
    context = "Car Hire (Fleet)";
  } else if (pathname === "/tours") {
    context = "Tours & Safaris";
  } else if (pathname === "/services") {
    context = "Our Services";
  } else if (pathname === "/bookings") {
    context = "a Booking";
  }

  const message = encodeURIComponent(
    `Hello Sea View Tours & Travel, I'm interested in ${context}. Please share more details.`
  );
  const whatsappUrl = `https://wa.me/${BRAND.phones[0].intl.replace(
    "+",
    ""
  )}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sea View Tours on WhatsApp"
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 sm:right-5"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}