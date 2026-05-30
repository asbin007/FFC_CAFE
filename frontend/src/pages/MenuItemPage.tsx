import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Star, Share2 } from "lucide-react";
import type { MenuItem, Review } from "../utils/types";
import { fetchMenu } from "../services/menuService";
import { fetchReviewsForMenu, submitReview } from "../services/reviewService";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import StarRating from "../components/StarRating";
import MenuCard from "../components/MenuCard";

const MenuItemPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();
  const { toast } = useToast();

  const [item, setItem] = useState<MenuItem | null>(null);
  const [related, setRelated] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const tableNumber = Number(localStorage.getItem("tableNumber") || 0) || undefined;
  const inCart = item ? cart.find((c) => c.id === item.id) : null;

  useEffect(() => {
    const load = async () => {
      try {
        const all = await fetchMenu();
        const found = all.find((m) => m.id === Number(id));
        if (!found) { navigate("/menu"); return; }
        setItem(found);
        setRelated(all.filter((m) => m.category === found.category && m.id !== found.id).slice(0, 4));
        const revs = await fetchReviewsForMenu(found.id);
        setReviews(revs);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    try {
      setSubmitting(true);
      await submitReview(item.id, {
        rating,
        comment: comment.trim() || undefined,
        customerName: name.trim() || undefined,
        tableNumber,
      });
      toast("Thanks for your review!");
      setComment(""); setName(""); setRating(5); setShowForm(false);
      const revs = await fetchReviewsForMenu(item.id);
      setReviews(revs);
    } catch {
      toast("Failed to submit review", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share && item) {
      await navigator.share({ title: item.name, text: item.description, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast("Link copied to clipboard");
    }
  };

  if (loading) {
    return (
      <div className="py-20">
        <Container>
          <div className="animate-pulse space-y-6 max-w-4xl mx-auto">
            <div className="h-72 bg-paper-200 rounded-3xl" />
            <div className="h-8 bg-paper-200 rounded w-1/2" />
            <div className="h-4 bg-paper-200 rounded w-full" />
          </div>
        </Container>
      </div>
    );
  }

  if (!item) return null;

  const avg = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="py-10">
      <Container>
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-ink-500">
            <Link to="/menu" className="hover:text-clay-500 flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Menu
            </Link>
            <span>/</span>
            <Link to={`/menu?category=${item.category}`} className="hover:text-clay-500">
              {item.category}
            </Link>
            <span>/</span>
            <span className="text-ink-900">{item.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-square">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600";
                }}
              />
              <span className="absolute top-4 left-4 bg-paper-50/95 backdrop-blur-sm text-ink-700 text-xs px-3 py-1 rounded-full font-medium">
                {item.category}
              </span>
              {!item.available && (
                <div className="absolute inset-0 bg-paper-50/70 backdrop-blur-sm flex items-center justify-center">
                  <span className="bg-ink-900 text-paper-50 px-4 py-2 rounded-full text-xs uppercase tracking-widest">
                    Unavailable
                  </span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="font-display text-4xl sm:text-5xl text-ink-900 leading-tight">
                  {item.name}
                </h1>
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full bg-paper-100 hover:bg-paper-200 flex items-center justify-center text-ink-500 flex-shrink-0 transition-colors"
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <StarRating value={avg} size="md" />
                <span className="text-ink-500 text-sm">
                  {reviews.length === 0
                    ? "No reviews yet"
                    : `${avg.toFixed(1)} · ${reviews.length} review${reviews.length > 1 ? "s" : ""}`}
                </span>
              </div>

              <p className="text-ink-700 leading-relaxed text-lg mb-8 flex-1">
                {item.description}
              </p>

              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-4xl text-ink-900 font-bold">
                  <span className="text-clay-500 text-xl align-top">Rs.</span> {item.price}
                </span>

                {inCart ? (
                  <div className="flex items-center gap-2 bg-ink-900 rounded-full p-1.5">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-10 h-10 rounded-full hover:bg-clay-500 text-paper-50 flex items-center justify-center transition-colors"
                      aria-label="Decrease"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-paper-50 font-bold">
                      {inCart.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-10 h-10 rounded-full bg-clay-500 hover:bg-clay-600 text-paper-50 flex items-center justify-center transition-colors"
                      aria-label="Increase"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <Button
                    size="lg"
                    onClick={() => { addToCart(item); toast(`${item.name} added to cart`); }}
                    disabled={!item.available}
                  >
                    <Plus className="w-4 h-4" />
                    Add to Cart
                  </Button>
                )}
              </div>

              <div className="bg-paper-100 rounded-2xl p-4 text-sm text-ink-500">
                <p>📍 Available at <strong className="text-ink-900">FFC — Foods & Fun Center</strong>, Bhaktapur</p>
                <p className="mt-1">🕐 Served daily · 7 AM – 9 PM</p>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="border-t border-paper-200 pt-10 mb-16">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display text-3xl text-ink-900">Reviews</h2>
              {!showForm && (
                <Button size="sm" variant="secondary" onClick={() => setShowForm(true)}>
                  Write a Review
                </Button>
              )}
            </div>

            {showForm && (
              <form
                onSubmit={handleSubmitReview}
                className="bg-paper-100 rounded-2xl p-6 mb-6 space-y-3 border border-paper-200"
              >
                <div>
                  <label className="text-ink-500 text-xs uppercase tracking-widest block mb-2">
                    Your rating
                  </label>
                  <StarRating value={rating} size="lg" interactive onChange={setRating} />
                </div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  aria-label="Your name"
                  className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-colors"
                />
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  aria-label="Review comment"
                  className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none resize-none transition-colors"
                />
                <div className="flex gap-2">
                  <Button type="submit" size="sm" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit Review"}
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {reviews.length === 0 ? (
              <div className="text-center py-12 bg-paper-100 rounded-2xl border border-paper-200">
                <Star className="w-8 h-8 text-paper-300 mx-auto mb-2" />
                <p className="text-ink-500">Be the first to review {item.name}.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-paper-50 border border-paper-200 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-ink-900 text-sm">
                          {r.customerName || "Anonymous"}
                          {r.tableNumber && (
                            <span className="text-ink-500/70 text-xs ml-2">· Table {r.tableNumber}</span>
                          )}
                        </p>
                        <StarRating value={r.rating} size="sm" />
                      </div>
                      <span className="text-ink-500/70 text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {r.comment && (
                      <p className="text-ink-700 text-sm leading-relaxed mt-2">{r.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Related items */}
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-3xl text-ink-900 mb-6">
                More from {item.category}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((r) => (
                  <MenuCard key={r.id} item={r} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default MenuItemPage;
