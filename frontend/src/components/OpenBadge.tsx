import { useEffect, useState } from "react";
import { isOpenNow } from "../utils/isOpen";

const OpenBadge = () => {
  const [status, setStatus] = useState(isOpenNow());

  useEffect(() => {
    const interval = setInterval(() => setStatus(isOpenNow()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:flex items-center gap-2 text-xs">
      <span
        className={`w-2 h-2 rounded-full ${
          status.open ? "bg-leaf-500 animate-pulse" : "bg-clay-200"
        }`}
      />
      <span className={status.open ? "text-leaf-600" : "text-ink-500"}>
        {status.label}
      </span>
    </div>
  );
};

export default OpenBadge;
