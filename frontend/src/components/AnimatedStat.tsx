import { useCountUp } from "../hooks/useCountUp";

interface Props {
  value: string; // e.g. "5K+", "4.8", "100%"
  label: string;
}

const AnimatedStat = ({ value, label }: Props) => {
  // Extract numeric part for animation
  const numMatch = value.match(/[\d.]+/);
  const numericPart = numMatch ? parseFloat(numMatch[0]) : 0;
  const prefix = value.replace(/[\d.]+.*/, "");
  const suffix = value.replace(/^[^0-9]*[\d.]+/, "");

  const { count, ref } = useCountUp(numericPart, 1800);

  const displayNum = Number.isInteger(numericPart)
    ? count.toLocaleString()
    : count.toFixed(1);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-5xl md:text-6xl text-clay-400 font-bold">
        {prefix}{displayNum}{suffix}
      </p>
      <p className="text-paper-100/70 text-xs uppercase tracking-[0.25em] mt-2">
        {label}
      </p>
    </div>
  );
};

export default AnimatedStat;
