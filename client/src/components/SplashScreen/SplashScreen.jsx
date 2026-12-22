import { useEffect, useState } from "react";
import "./splash-screen.css";

const SPLASH_VIDEO_URL =
  "https://res.cloudinary.com/djud9gkxx/video/upload/f_auto,q_auto/side-kick-intro-video.mp4";

export default function SplashScreen({ onFinish }) {
  const [fadingOut, setFadingOut] = useState(false);

  const handleClose = () => {
    setFadingOut(true);
    sessionStorage.setItem("sidekick_intro_seen", "true");
    // Match CSS transition duration (400ms)
    setTimeout(onFinish, 400);
  };

  // Safety fallback in case autoplay is blocked or network stalls
  useEffect(() => {
    const timer = setTimeout(handleClose, 12000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`splash-overlay ${fadingOut ? "splash-fade-out" : ""}`}>
      <video
        className="splash-video"
        src={SPLASH_VIDEO_URL}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleClose}
        onError={handleClose}
      />
      <button type="button" className="splash-skip-btn" onClick={handleClose}>
        Skip Intro
      </button>
    </div>
  );
}
