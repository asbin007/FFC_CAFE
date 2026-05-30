import { useEffect, useRef, useState } from "react";
import { X, Plus } from "lucide-react";
import type { MenuItem, Review } from "../utils/types";
import { fetchReviewsForMenu, submitReview } from "../services/reviewService";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import StarRating from "./StarRating";
import Button from "./ui/Button";

interface Props {
  item: MenuItem;
  onClose: () => void;
}

const MenuItemModal = ({ item, onClose }: Props) => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const tableNumber = Number(localStorage.getItem("tableNumber") || 0) || undefined;

  const load = async () => {
    try {
      const data = await fetchReviewsForMenu(item.id);
      setReviews(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Trap focus inside dialog with Tab/Shift+Tab
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";

    // Focus the close button on open
    closeBtnRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await submitReview(item.id, {
        rating,
        comment: comment.trim() || undefined,
        customerName: name.trim() || undefined,
        tableNumber,
      });
      toast("Thanks for your review!");
      setComment("");
      setName("");
      setRating(5);
      setShowForm(false);
      load();
    } catch {
      toast("Failed to submit review", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(item);
    toast(`${item.name} added to cart`);
  };

  const avg =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-item-title"
        className="bg-paper-50 rounded-t-3xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-soft-lg animate-slide-up sm:animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-64 sm:h-72 object-cover"
          />
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-paper-50/95 hover:bg-paper-100 text-ink-900 flex items-center justify-center backdrop-blur shadow-soft focus:outline-none focus:ring-2 focus:ring-clay-400"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent"
            aria-hidden
          />
          <div className="absolute bottom-5 left-6 right-6 text-paper-50">
            <span className="text-xs text-clay-200 uppercase tracking-[0.25em] font-medium">
              {item.category}
            </span>
            <h2
              id="menu-item-title"
              className="font-display text-3xl sm:text-4xl mt-1"
            >
              {item.name}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4 justify-between">
            <div className="flex items-center gap-3">
              <StarRating value={avg} size="md" />
              <span className="text-ink-500 text-sm">
                {reviews.length === 0
                  ? "No reviews yet"
                  : `${avg.toFixed(1)} · ${reviews.length} review${reviews.length > 1 ? "s" : ""}`}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-ink-900 font-display text-3xl font-bold">
                <span className="text-clay-500 text-lg align-top">Rs.</span>{" "}
                {item.price}
              </span>
              <Button onClick={handleAddToCart} disabled={!item.available} size="md">
                <Plus className="w-4 h-4" aria-hidden />
                {item.available ? "Add" : "Unavailable"}
              </Button>
            </div>
          </div>

          <p className="text-ink-700 leading-relaxed text-base">{item.description}</p>

          <div className="border-t border-paper-200 pt-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-display text-2xl text-ink-900">Reviews</h3>
              {!showForm && (
                <Button size="sm" variant="ghost" onClick={() => setShowForm(true)}>
                  Write a Review
                </Button>
              )}
            </div>

            {showForm && (
              <form
                onSubmit={handleSubmit}
                className="bg-paper-100 rounded-2xl p-5 mb-5 space-y-3 border border-paper-200"
              >
                <div>
                  <label
                    id="rating-label"
                    className="text-ink-500 text-xs uppercase tracking-widest block mb-2"
                  >
                    Your rating
                  </label>
                  <div role="radiogroup" aria-labelledby="rating-label">
                    <StarRating
                      value={rating}
                      size="lg"
                      interactive
                      onChange={setRating}
                    />
                  </div>
                </div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  aria-label="Your name"
                  className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-lg px-4 py-2.5 text-ink-900 placeholder-ink-500/50 outline-none text-sm transition-colors"
                />
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  aria-label="Review comment"
                  className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-lg px-4 py-2.5 text-ink-900 placeholder-ink-500/50 outline-none text-sm resize-none transition-colors"
                />
                <div className="flex gap-2">
                  <Button type="submit" size="sm" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit Review"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {loading ? (
              <p className="text-ink-500 text-sm">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <div className="text-center py-10 bg-paper-100 rounded-2xl border border-paper-200">
                <p className="text-ink-500 text-sm">
                  Be the first to review this item.
                </p>
              </div>
            ) : (
              <ul className="space-y-3 max-h-72 overflow-y-auto pr-2">
                {reviews.map((r) => (
                  <li
                    key={r.id}
                    className="bg-paper-100 border border-paper-200 rounded-2xl p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-ink-900 font-medium text-sm">
                          {r.customerName || "Anonymous"}
                          {r.tableNumber && (
                            <span className="text-ink-500/70 text-xs ml-2">
                              · Table {r.tableNumber}
                            </span>
                          )}
                        </p>
                        <StarRating value={r.rating} size="sm" />
                      </div>
                      <span className="text-ink-500/70 text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {r.comment && (
                      <p className="text-ink-700 text-sm leading-relaxed">
                        {r.comment}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemModal;
