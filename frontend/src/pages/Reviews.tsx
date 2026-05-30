import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, MessageSquare } from "lucide-react";
import API from "../services/api";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import StarRating from "../components/StarRating";
import Button from "../components/ui/Button";
import Reveal from "../components/Reveal";

interface ReviewWithMenu {
  id: number;
  menuId: number;
  rating: number;
  comment: string | null;
  customerName: string | null;
  tableNumber: number | null;
  createdAt: string;
  menu?: { id: number; name: string; image: string };
}

const Reviews = () => {
  const [reviews, setReviews] = useState<ReviewWithMenu[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/reviews");
        setReviews(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div className="py-16 min-h-screen">
      <Container>
        <SectionHeading
          eyebrow="Reviews"
          title="What our guests say"
          subtitle="Real feedback from real people who've eaten at FFC."
        />

        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-clay-100 border-t-clay-500 rounded-full animate-spin mx-auto" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-20 bg-paper-50 rounded-3xl border border-paper-200">
            <MessageSquare className="w-12 h-12 text-paper-300 mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink-900 mb-2">No reviews yet</h3>
            <p className="text-ink-500 mb-6">Be the first to share your experience at FFC.</p>
            <Link to="/menu">
              <Button>Browse Menu & Review</Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Summary */}
            <Reveal>
              <div className="bg-paper-50 border border-paper-200 rounded-3xl p-8 mb-10 grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center md:text-left">
                  <p className="font-display text-6xl text-ink-900 font-bold mb-2">
                    {avgRating.toFixed(1)}
                  </p>
                  <StarRating value={avgRating} size="lg" />
                  <p className="text-ink-500 text-sm mt-2">
                    Based on {reviews.length} review{reviews.length > 1 ? "s" : ""}
                  </p>
                </div>
                <div className="space-y-2">
                  {ratingCounts.map(({ star, count }) => {
                    const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-3">
                        <span className="text-sm text-ink-500 w-6">{star}★</span>
                        <div className="flex-1 h-2.5 bg-paper-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold-400 rounded-full transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-ink-500 w-8">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Review list */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((r) => (
                <Reveal key={r.id}>
                  <div className="bg-paper-50 border border-paper-200 rounded-2xl p-5 hover:shadow-soft transition-shadow h-full flex flex-col">
                    {r.menu && (
                      <Link
                        to={`/menu/${r.menu.id}`}
                        className="flex items-center gap-3 mb-3 group"
                      >
                        <img
                          src={r.menu.image}
                          alt={r.menu.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="text-ink-900 font-medium text-sm group-hover:text-clay-500 transition-colors">
                          {r.menu.name}
                        </span>
                      </Link>
                    )}
                    <StarRating value={r.rating} size="sm" />
                    {r.comment && (
                      <p className="text-ink-700 text-sm leading-relaxed mt-3 flex-1">
                        "{r.comment}"
                      </p>
                    )}
                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-paper-200">
                      <span className="text-ink-900 text-sm font-medium">
                        {r.customerName || "Anonymous"}
                      </span>
                      <span className="text-ink-500/70 text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <p className="text-ink-500 mb-4">Enjoyed your meal? Share your experience.</p>
              <Link to="/menu">
                <Button variant="secondary">
                  <Star className="w-4 h-4" />
                  Leave a Review
                </Button>
              </Link>
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default Reviews;
