import Link from 'next/link';

// A simpler, cleaner WhatsApp icon SVG
const WhatsAppIcon = () => (
    <svg 
        fill="currentColor" 
        viewBox="0 0 24 24" 
        width="32" 
        height="32" 
        className="text-white"
    >
        <path d="M16.75 13.96c.25.13.4.38.4.66 0 .41-.34.75-.75.75h-1.5c-.3 0-.55-.21-.63-.48-.23-.72-1-2.25-2.22-3.47s-2.75-2-3.47-2.22c-.27-.08-.48-.33-.48-.63v-1.5c0-.41.34-.75.75-.75.28 0 .53.15.66.4.72.23 2.25 1 3.47 2.22s2 2.75 2.22 3.47z"></path>
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.74.45 3.37 1.25 4.79L2 22l5.21-1.25c1.42.8 3.05 1.25 4.79 1.25 5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.56 0-3.04-.45-4.33-1.25L5 19.5l.75-2.67C4.95 15.54 4.5 13.82 4.5 12c0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5-3.36 7.5-7.5 7.5z"></path>
    </svg>
);


export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/5548998197925"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg flex items-center justify-center transform transition-transform duration-300 hover:scale-110"
      aria-label="Fale conosco no WhatsApp"
    >
      <WhatsAppIcon />
    </Link>
  );
}