import { useEffect, useState } from "react";
import logo from "@/assets/bluluma-logo.svg";

const SESSION_KEY = "blulumaLoaderShown";

const PageLoader = () => {
  // Only a fast first load gets the logo moment. When the scripts arrive late (slow phones), the
  // pre-rendered page is already on screen; covering it with a white panel would hide what people are reading.
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem(SESSION_KEY) && performance.now() < 1500;
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, "1");
    if (!visible) return;
    const fade = setTimeout(() => setFadeOut(true), 500);
    const done = setTimeout(() => setVisible(false), 850);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [visible]);

  if (!visible) return null;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-background flex items-center justify-center transition-opacity ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: "350ms" }}
    >
      <img
        src={logo}
        alt="Bluluma Design"
        className="h-20 md:h-28 w-auto"
        style={
          prefersReduced
            ? {}
            : {
                animation: "loaderReveal 1s ease-out forwards",
              }
        }
      />
    </div>
  );
};

export default PageLoader;
