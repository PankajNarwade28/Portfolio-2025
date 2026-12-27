import { useEffect, useState } from "react";
import "./LoadingAnimation.css";

const loadingQuotes = [
  "Hold tight, magic is loading...",
  "Crafting something extraordinary...",
  "Building your experience...",
  "Almost there, stay with us...",
  "Assembling the pieces...",
  "Loading greatness...",
  "Just a few more seconds...",
];

export default function LoadingAnimation() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIndex((currentIndex) => (currentIndex + 1) % loadingQuotes.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main
      className="main-loading-screen"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="main-loading-spinner" aria-hidden="true" />
      <div className="main-loading-quote">
        <span className="main-loading-quote-mark" aria-hidden="true">
          “
        </span>
        <p key={quoteIndex}>{loadingQuotes[quoteIndex]}</p>
      </div>
    </main>
  );
}
