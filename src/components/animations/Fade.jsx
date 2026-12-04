import React, { useEffect, useRef } from "react";

// Kaydırınca belirme: .fade-in-section sınıfı (mains.scss) + IntersectionObserver. Astro'daki scripts/enhancements.js ile aynı mekanizma.
const Fade = ({ children, style, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fade-in-section ${className}`.trim()} style={{ display: "block", ...style }}>
      {children}
    </div>
  );
};

export default Fade;
