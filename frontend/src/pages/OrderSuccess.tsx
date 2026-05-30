import { Link, useParams } from "react-router-dom";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

const OrderSuccess = () => {
  const { tableNumber } = useParams();

  return (
    <div className="py-24 min-h-[80vh] flex items-center">
      <Container>
        <div className="max-w-xl mx-auto text-center bg-paper-50 border border-paper-200 rounded-3xl p-10 shadow-soft animate-fade-up">
          <div className="relative inline-flex mb-6">
            <div className="absolute inset-0 bg-leaf-500 rounded-full blur-2xl opacity-30 animate-pulse" />
            <div className="relative w-24 h-24 rounded-full bg-leaf-500 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-paper-50" />
            </div>
          </div>
          <h1 className="font-display text-5xl text-ink-900 mb-4 leading-tight">
            Order Sent <em className="text-clay-500 not-italic">Successfully</em>
          </h1>
          <p className="text-ink-500 text-lg mb-8 max-w-md mx-auto leading-relaxed">
            Your order for{" "}
            <span className="text-clay-500 font-semibold">Table #{tableNumber}</span>{" "}
            has been sent to the kitchen. Sit back, relax — we'll have it out shortly.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to={`/table/${tableNumber}`}>
              <Button size="lg">
                <ArrowLeft className="w-4 h-4" />
                Back to Menu
              </Button>
            </Link>
          </div>

          <p className="mt-10 text-ink-500/70 text-xs uppercase tracking-[0.3em]">
            Thank you · धन्यवाद
          </p>
        </div>
      </Container>
    </div>
  );
};

export default OrderSuccess;
