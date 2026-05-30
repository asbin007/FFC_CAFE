import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "9779800000000"; // Replace with actual FFC number

interface Props {
  message?: string;
  className?: string;
}

const WhatsAppButton = ({ message, className = "" }: Props) => {
  const text = message || "Hi FFC! I'd like to place an order.";
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-medium px-5 py-3 rounded-full shadow-soft transition-all active:scale-95 ${className}`}
      aria-label="Order via WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span>Order via WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
