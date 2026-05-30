import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, Star, Heart } from "lucide-react";
import type { MenuItem } from "../utils/types";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useFavorites } from "../context/FavoritesContext";

interface Props {
  item: MenuItem;
}

const MenuCard = ({ item }: Props) => {
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imgError, setImgError] = useState(false);

  const inCart = cart.find((c) => c.id === item.id);
  const liked = isFavorite(item.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
    toast(`${item.name} added to cart`);
  };

  const handleInc = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    increaseQty(item.id);
  };

  const handleDec = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    decreaseQty(item.id);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(item.id);
    toast(liked ? `Removed from favorites` : `${item.name} saved to favorites`);
  };

  const rating = item.avgRating ?? 0;
  const reviewCount = item.reviewCount ?? 0;

  const imgSrc = imgError
    ? "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
    : item.image;

  return (
    <Link
      to={`/menu/${item.id}`}
      className="group bg-paper-50 rounded-2xl sm:rounded-3xl overflow-hidden border border-paper-200 hover:border-clay-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg flex sm:flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-clay-400 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50"
      aria-label={`${item.name} — Rs. ${item.price}. View details.`}
    >
      {/* Image — compact on mobile (square left), tall on desktop (top) */}
      <div className="relative overflow-hidden w-28 h-28 sm:w-full sm:h-52 flex-shrink-0">
        <img
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent hidden sm:block" aria-hidden />

        {/* Category badge — desktop only */}
        <span className="absolute top-2 left-2 bg-paper-50/95 backdrop-blur-sm text-ink-700 text-[10px] px-2 py-0.5 rounded-full font-medium hidden sm:block">
          {item.category}
        </span>

        {/* Heart — desktop only (on mobile it's too cramped) */}
        <button
          onClick={handleFav}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full items-center justify-center transition-all active:scale-90 hidden sm:flex ${
            liked
              ? "bg-clay-500 text-paper-50"
              : "bg-paper-50/95 backdrop-blur-sm text-ink-500 hover:text-clay-500"
          }`}
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
        </button>

        {!item.available && (
          <div className="absolute inset-0 bg-paper-50/70 backdrop-blur-sm flex items-center justify-center">
            <span className="bg-ink-900 text-paper-50 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
              Unavailable
            </span>
          </div>
        )}

        {/* Rating badge — desktop only */}
        {reviewCount > 0 && (
          <span className="absolute bottom-2 left-2 bg-paper-50/95 backdrop-blur-sm text-ink-700 text-[10px] px-2 py-0.5 rounded-full font-medium items-center gap-1 hidden sm:flex">
            <Star className="w-3 h-3 fill-gold-400 text-gold-400" aria-hidden />
            {rating.toFixed(1)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-5 flex flex-col flex-1 min-w-0">
        {/* Mobile: category + rating inline */}
        <div className="flex items-center gap-2 mb-1 sm:hidden">
          <span className="text-[10px] text-clay-500 font-medium uppercase tracking-wider">
            {item.category}
          </span>
          {reviewCount > 0 && (
            <span className="text-[10px] text-ink-500 flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-gold-400 text-gold-400" aria-hidden />
              {rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="font-display text-base sm:text-xl text-ink-900 leading-tight group-hover:text-clay-500 transition-colors truncate sm:whitespace-normal">
          {item.name}
        </h3>
        <p className="text-ink-500 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-5 line-clamp-1 sm:line-clamp-2 flex-1">
          {item.description}
        </p>

        <div className="flex items-center justify-between gap-2">
          <span className="text-ink-900 font-display text-lg sm:text-2xl font-bold whitespace-nowrap">
            <span className="text-clay-500 text-xs sm:text-base font-sans">Rs.</span>{" "}
            {item.price}
          </span>

          {inCart ? (
            <div
              className="flex items-center gap-0.5 bg-ink-900 rounded-full p-0.5 shadow-soft"
              onClick={(e) => e.preventDefault()}
            >
              <button
                onClick={handleDec}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full hover:bg-clay-500 text-paper-50 flex items-center justify-center transition-colors"
                aria-label={`Decrease ${item.name} quantity`}
              >
                <Minus className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden />
              </button>
              <span className="w-5 sm:w-7 text-center text-paper-50 text-xs sm:text-sm font-bold" aria-live="polite">
                {inCart.quantity}
              </span>
              <button
                onClick={handleInc}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-clay-500 hover:bg-clay-600 text-paper-50 flex items-center justify-center transition-colors"
                aria-label={`Increase ${item.name} quantity`}
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              disabled={!item.available}
              className="bg-ink-900 hover:bg-clay-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-paper-50 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center active:scale-90 shadow-soft"
              aria-label={`Add ${item.name} to cart`}
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MenuCard;
