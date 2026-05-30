import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "9779800000000";

const FloatingWhatsApp = () => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi FFC! I'd like to know more."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-5 z-30 w-14 h-14 bg-[#25D366] hover:bg-[#1fb855] rounded-full flex items-center justify-center shadow-soft-lg transition-all hover:scale-110 active:scale-95 group"
    >
      <MessageCircle className="w-6 h-6 text-white" />
      <span className="absolute left-full ml-3 bg-ink-900 text-paper-50 text-xs px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-soft">
        Chat with us
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
