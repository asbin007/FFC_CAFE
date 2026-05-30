import { useState } from "react";
import { Calendar, Clock, Users, CheckCircle2 } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import DateChips from "../components/DateChips";
import { useToast } from "../context/ToastContext";
import { createReservation } from "../services/reservationService";
import { generateTimeSlots, formatSlot, todayString } from "../utils/timeSlots";

const allSlots = generateTimeSlots();

const groupSlots = () => {
  const morning = allSlots.filter((s) => Number(s.split(":")[0]) < 12);
  const afternoon = allSlots.filter((s) => {
    const h = Number(s.split(":")[0]);
    return h >= 12 && h < 17;
  });
  const evening = allSlots.filter((s) => Number(s.split(":")[0]) >= 17);
  return { morning, afternoon, evening };
};

const groups = groupSlots();

const Reservation = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    guests: 2,
    date: todayString(),
    time: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.time) {
      toast("Please select a time slot", "error");
      return;
    }
    try {
      setSubmitting(true);
      await createReservation({
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        guests: form.guests,
        date: form.date,
        time: form.time,
        notes: form.notes || undefined,
      });
      toast("Reservation request sent!");
      setSuccess(true);
    } catch (err) {
      toast("Could not send reservation. Try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="py-24">
        <Container>
          <div className="max-w-xl mx-auto text-center bg-paper-50 border border-paper-200 rounded-3xl p-10 shadow-soft animate-fade-up">
            <div className="inline-flex w-20 h-20 rounded-full bg-leaf-500 items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-paper-50" />
            </div>
            <h2 className="font-display text-4xl text-ink-900 mb-3">
              Reservation Sent
            </h2>
            <p className="text-ink-500 mb-2 text-lg">
              <span className="text-clay-500 font-medium">{form.name}</span>, we got
              your request for {form.guests} guest{form.guests > 1 ? "s" : ""}
            </p>
            <div className="bg-paper-100 rounded-2xl p-5 my-6 inline-flex flex-col gap-1">
              <p className="text-clay-500 font-display text-2xl">
                {form.date} · {formatSlot(form.time)}
              </p>
            </div>
            <p className="text-ink-500 text-sm mb-8">
              We'll call you at <strong className="text-ink-900">{form.phone}</strong>{" "}
              shortly to confirm.
            </p>
            <Button
              size="lg"
              onClick={() => {
                setSuccess(false);
                setForm({
                  name: "",
                  phone: "",
                  email: "",
                  guests: 2,
                  date: todayString(),
                  time: "",
                  notes: "",
                });
              }}
            >
              Make Another Reservation
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Reserve a Table"
          title="Save your seat"
          subtitle="Tell us when, how many, and we'll have a warm corner ready for you."
        />

        <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-paper-50 border border-paper-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-soft"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name" required>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Your name"
                />
              </Field>
              <Field label="Phone" required>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  placeholder="98XXXXXXXX"
                />
              </Field>
            </div>

            <Field label="Email (optional)">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
                placeholder="you@email.com"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Date" required icon={<Calendar className="w-4 h-4" />}>
                <DateChips
                  value={form.date}
                  onChange={(d) => setForm({ ...form, date: d })}
                />
              </Field>
              <Field label="Guests" required icon={<Users className="w-4 h-4" />}>
                <select
                  value={form.guests}
                  onChange={(e) =>
                    setForm({ ...form, guests: Number(e.target.value) })
                  }
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-clay-500" />
                <label className="text-ink-500 text-xs uppercase tracking-widest font-medium">
                  Time slot *
                </label>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Morning", slots: groups.morning, icon: "🌅" },
                  { label: "Afternoon", slots: groups.afternoon, icon: "☀️" },
                  { label: "Evening", slots: groups.evening, icon: "🌙" },
                ].map((g) => (
                  <div key={g.label}>
                    <p className="text-ink-500 text-xs mb-2">
                      {g.icon} {g.label}
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {g.slots.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setForm({ ...form, time: slot })}
                          className={`px-2 py-2 rounded-lg text-xs font-medium border transition-all active:scale-95 ${
                            form.time === slot
                              ? "bg-clay-500 text-paper-50 border-clay-500 shadow-soft"
                              : "bg-paper-100 text-ink-700 border-paper-200 hover:border-clay-200"
                          }`}
                        >
                          {formatSlot(slot)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Field label="Special requests">
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className={`${inputClass} resize-none`}
                placeholder="High chair, window seat, allergies, etc."
              />
            </Field>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Sending..." : "Reserve Table"}
            </Button>
          </form>

          <aside className="space-y-4">
            <div className="bg-ink-900 text-paper-50 rounded-3xl p-7 relative overflow-hidden">
              <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
              <h3 className="font-display text-xl mb-4 relative">Good to know</h3>
              <ul className="text-paper-100/80 text-sm space-y-3 relative">
                <li className="flex gap-2">
                  <span className="text-clay-400 mt-1">✦</span>
                  <span>Tables are held for 15 minutes past your time</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-clay-400 mt-1">✦</span>
                  <span>Groups of 6+ — please call us directly</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-clay-400 mt-1">✦</span>
                  <span>We'll confirm by phone within an hour</span>
                </li>
              </ul>
            </div>
            <div className="bg-paper-50 border border-paper-200 rounded-3xl p-7 shadow-soft">
              <p className="text-clay-500 text-xs uppercase tracking-[0.25em] mb-2">
                Need to call?
              </p>
              <p className="text-ink-900 font-display text-2xl">+977 980-000-0000</p>
              <p className="text-ink-500 text-sm mt-1">7 AM – 10 PM, every day</p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};

const inputClass =
  "w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-colors";

interface FieldProps {
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const Field = ({ label, required, icon, children }: FieldProps) => (
  <div>
    <label className="text-ink-500 text-xs uppercase tracking-widest font-medium mb-1.5 flex items-center gap-1.5">
      {icon}
      {label}
      {required && <span className="text-clay-500">*</span>}
    </label>
    {children}
  </div>
);

export default Reservation;
