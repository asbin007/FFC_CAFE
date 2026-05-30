import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}

const Container = ({ children, className = "", wide = false }: Props) => (
  <div
    className={`mx-auto px-4 sm:px-6 lg:px-8 ${
      wide ? "max-w-[1600px]" : "max-w-7xl 2xl:max-w-[1400px]"
    } ${className}`}
  >
    {children}
  </div>
);

export default Container;
