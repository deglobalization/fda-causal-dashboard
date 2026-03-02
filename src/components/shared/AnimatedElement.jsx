import { useRef } from "react";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

export default function AnimatedElement({ children, className = "", stagger = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  const staggerClass = stagger > 0 ? ` stagger-${stagger}` : "";

  return (
    <Tag
      ref={ref}
      className={`animate-on-scroll${isVisible ? " visible" : ""}${staggerClass} ${className}`}
    >
      {children}
    </Tag>
  );
}
