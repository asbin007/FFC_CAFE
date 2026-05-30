import { ReactNode } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface Props {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const Reveal = ({ children, className = "", as = "div" }: Props) => {
  const ref = useScrollReveal<HTMLDivElement>();
  const Tag = as as any;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
};

export default Reveal;
