import { useEffect, useState } from "react";
import { observeOnce } from "@/lib/observeVisibility";
import { cn } from "@/lib/utils";

export default function Reveal({ children, delay = 0, className, as: Tag = "div" }) {
  const [ref, setRef] = useState(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref) return;
    return observeOnce(ref, () => setShown(true));
  }, [ref]);

  return (
    <Tag
      ref={setRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", shown && "reveal-in", className)}
    >
      {children}
    </Tag>
  );
}