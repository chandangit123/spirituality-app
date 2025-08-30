import React, { useRef, useEffect, useState } from "react";
import "./FadeInSection.css";

function FadeInSection({ children }) {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const { current } = domRef; // ✅ Capture ref value at effect start
    if (!current) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => setVisible(entry.isIntersecting));
    });

    observer.observe(current);

    return () => {
      if (current) {
        observer.unobserve(current); // ✅ Use captured value, not domRef.current
      }
    };
  }, []);

  return (
    <div
      className={`fade-in-section ${isVisible ? "is-visible" : ""}`}
      ref={domRef}
    >
      {children}
    </div>
  );
}

export default FadeInSection;
