import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { placeOrder } from "../services/orderService";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import EmptyCart from "../components/illustrations/EmptyCart";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice, clearCart } =
    useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const tableNumber = Number(localStorage.getItem("tableNumber") || 0);

  const handleSendOrder = async () => {
    if (!tableNumber) {
      toast("Please scan a table QR first", "error");
      navigate("/");
      return;
    }
    if (cart.length === 0) return;

    try {
      setSubmitting(true);
      await placeOrder({
        tableNumber,
        items: cart.map((c) => ({ menuId: c.id, quantity: c.quantity })),
      });
      clearCart();
      navigate(`/table/${tableNumber}/success`);
    } catch (err) {
      toast("Failed to send order. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16 min-h-screen">
      <Container>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-7 h-7 text-clay-500" />
            <h1 className="font-display text-5xl text-ink-900">Your Cart</h1>
          </div>

          {tableNumber > 0 && (
            <p className="text-ink-500 mb-8">
              Ordering for{" "}
              <span className="text-clay-500 font-bold">Table #{tableNumber}</span>
            </p>
          )}

          {cart.length === 0 ? (
            <div className="text-center py-16 bg-paper-50 rounded-3xl border border-paper-200">
              <EmptyCart className="w-48 mx-auto mb-6" />
              <h2 className="font-display text-2xl text-ink-900 mb-2">
                Your cart is empty
              </h2>
              <p className="text-ink-500 mb-6 max-w-sm mx-auto">
                Browse the menu and tap items to add them here. The kettle's on.
              </p>
              <Link to="/menu">
                <Button>
                  Browse Menu <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-paper-50 border border-paper-200 rounded-2xl p-3 sm:p-4 hover:shadow-soft transition-shadow"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-ink-900 font-medium truncate">{item.name}</h3>
                      <p className="text-clay-500 text-sm font-display">
                        Rs. {item.price}
                      </p>
                      <div className="flex items-center gap-1 mt-2 sm:hidden">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-7 h-7 rounded-full bg-paper-100 text-ink-700 flex items-center justify-center hover:bg-paper-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="w-7 h-7 rounded-full bg-paper-100 text-ink-700 flex items-center justify-center hover:bg-paper-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-1 bg-paper-100 rounded-full p-1">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-8 h-8 rounded-full hover:bg-paper-50 text-ink-700 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-8 h-8 rounded-full hover:bg-paper-50 text-ink-700 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="hidden sm:block text-ink-900 font-medium w-20 text-right">
                      Rs. {item.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-9 h-9 rounded-full bg-clay-50 hover:bg-clay-100 text-clay-500 flex items-center justify-center transition-colors flex-shrink-0"
                      aria-label="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-paper-50 border border-paper-200 rounded-3xl p-6 shadow-soft">
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between text-ink-500">
                    <span>Subtotal</span>
                    <span>Rs. {totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-ink-500">
                    <span>Service</span>
                    <span>Included</span>
                  </div>
                </div>
                <div className="flex justify-between items-center border-t border-paper-200 pt-4 mb-5">
                  <span className="text-ink-900 text-lg font-medium">Total</span>
                  <span className="text-ink-900 font-display text-3xl font-bold">
                    <span className="text-clay-500 text-base align-top">Rs.</span>{" "}
                    {totalPrice.toFixed(2)}
                  </span>
                </div>

                <Button
                  onClick={handleSendOrder}
                  size="lg"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Order <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                {!tableNumber && (
                  <p className="text-clay-500 text-xs text-center mt-3">
                    Scan a table QR to place an order.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Cart;
