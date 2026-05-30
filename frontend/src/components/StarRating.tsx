import { Star } from "lucide-react";

interface Props {
  value: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (value: number) => void;
}

const SIZE = { sm: 14, md: 18, lg: 26 };

const StarRating = ({ value, size = "sm", interactive = false, onChange }: Props) => {
  const px = SIZE[size];
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value);
        return (
          <button
            type="button"
            key={star}
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            className={`${
              interactive
                ? "cursor-pointer hover:scale-110 transition-transform"
                : "cursor-default"
            }`}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
          >
            <Star
              size={px}
              className={
                filled
                  ? "fill-gold-400 text-gold-400"
                  : "fill-transparent text-paper-300"
              }
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
