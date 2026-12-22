import { useState } from "react";
import SplashScreen from "./components/SplashScreen/SplashScreen.jsx";

export default function App() {
  const [showSplash, setShowSplash] = useState(
    () => !sessionStorage.getItem("sidekick_intro_seen"),
  );

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      {/* Your existing BrowserRouter / Routes live here */}
    </>
  );
}
