const EmptyCart = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 240 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    {/* Saucer */}
    <ellipse cx="120" cy="160" rx="90" ry="14" fill="#f5d7c1" />
    {/* Cup body */}
    <path
      d="M50 80 H190 V120 Q190 160 150 160 H90 Q50 160 50 120 Z"
      fill="#fbf6ee"
      stroke="#3a2417"
      strokeWidth="3"
    />
    {/* Handle */}
    <path
      d="M190 95 Q220 95 220 115 Q220 135 190 135"
      fill="none"
      stroke="#3a2417"
      strokeWidth="3"
    />
    {/* Coffee surface */}
    <ellipse cx="120" cy="80" rx="70" ry="9" fill="#7d3919" />
    <ellipse cx="120" cy="78" rx="65" ry="6" fill="#a14922" />
    {/* Steam */}
    <path
      d="M95 50 Q100 35 95 25 Q90 15 100 8"
      stroke="#c2602f"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
      opacity="0.6"
    />
    <path
      d="M120 45 Q125 30 120 20 Q115 10 122 4"
      stroke="#c2602f"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
      opacity="0.45"
    />
    <path
      d="M145 50 Q150 35 145 25 Q140 15 150 8"
      stroke="#c2602f"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
      opacity="0.6"
    />
  </svg>
);

export default EmptyCart;
