import { useEffect, useState } from "react";

export function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setIsVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="cinematic-intro" aria-hidden="true">
      <div className="cinematic-curtain cinematic-curtain-left" />
      <div className="cinematic-curtain cinematic-curtain-right" />
      <div className="cinematic-center-line" />
      <div className="cinematic-brand">
        <div className="cinematic-logo">
          <img
            src="/logoVRN.png"
            alt=""
            className="cinematic-logo-half cinematic-logo-half-left"
            width={180}
            height={180}
          />
          <img
            src="/logoVRN.png"
            alt=""
            className="cinematic-logo-half cinematic-logo-half-right"
            width={180}
            height={180}
          />
        </div>
        <p className="cinematic-name">VICKY RENTCAR NUSANTARA</p>
        <span className="cinematic-caption">RENTAL &amp; TRANSPORT</span>
      </div>
      <p className="cinematic-footer">SETIAP PERJALANAN PUNYA CERITA</p>
    </div>
  );
}
