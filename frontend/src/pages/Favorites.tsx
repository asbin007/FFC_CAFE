import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { useMenu } from "../hooks/useMenu";
import { useFavorites } from "../context/FavoritesContext";
import MenuCard from "../components/MenuCard";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Loader from "../components/Loader";

const Favorites = () => {
  const { menu, loading } = useMenu();
  const { favorites } = useFavorites();

  const favoriteItems = menu.filter((m) => favorites.includes(m.id));

  return (
    <div className="py-16 min-h-screen">
      <Container>
        <SectionHeading
          eyebrow="Your Favorites"
          title="Saved items"
          subtitle="Items you've hearted — quick access to your go-to picks."
        />

        {loading ? (
          <Loader />
        ) : favoriteItems.length === 0 ? (
          <div className="text-center py-20 bg-paper-50 rounded-3xl border border-paper-200">
            <Heart className="w-12 h-12 text-paper-300 mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink-900 mb-2">
              No favorites yet
            </h3>
            <p className="text-ink-500 mb-6 max-w-sm mx-auto">
              Tap the heart icon on any menu item to save it here for quick access.
            </p>
            <Link to="/menu">
              <Button>
                Browse Menu <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <p className="text-ink-500 text-sm mb-8 text-center">
              {favoriteItems.length} item{favoriteItems.length > 1 ? "s" : ""} saved
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default Favorites;
