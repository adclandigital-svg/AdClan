// "use client";

// import LenisProvider from "@/components/providers/LenisProvider";
// // import LoadingScreen from "@/components/home/loading/LoadingScreen";
// import LeadChatbot from "@/components/layout/SmartChatbot";
// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";
// import GsapErrorHandler from "@/components/GsapErrorHandler";
// import LoadingScreen from "@/components/home/loading/LoadingScreen";
// import { useState, useEffect } from "react";

// export default function RootLayoutClient({ children }) {
//   const [showLoader, setShowLoader] = useState(false);
//   useEffect(() => {
//     const hasLoaded = sessionStorage.getItem("hasLoaded");

//     if (!hasLoaded) {
//       setShowLoader(true);

//       // Show loader for 2.5 sec (adjust timing)
//       setTimeout(() => {
//         sessionStorage.setItem("hasLoaded", "true");
//       }, 2500);
//     }
//   }, []);
//   return (
//     <>
//       {showLoader ? <LoadingScreen /> : ""}
//       <GsapErrorHandler />
//       <LenisProvider>
//         <LeadChatbot />
//         <Navbar />
//         {children}
//         <Footer />
//       </LenisProvider>
//     </>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import LenisProvider from "@/components/providers/LenisProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeV3Navbar from "@/components/home-v3/HomeV3Navbar";
import HomeV3Footer from "@/components/home-v3/HomeV3Footer";
import GsapErrorHandler from "@/components/GsapErrorHandler";
import LoadingScreen from "@/components/home/loading/LoadingScreen";
import dynamic from "next/dynamic";
const GTM = dynamic(() => import("@/components/layout/GTM"), {
  ssr: false, // ✅ only load on client
});
import InstallPWA from "@/components/layout/InstallPWA";

const V3_OWN_CHROME_PREFIXES = [
  "/work",
  "/narrative",
  "/expertise",
  "/brands",
  "/connect",
  "/founder",
  "/pillars",
];

export default function RootLayoutClient({ children }) {
  const [showLoader, setShowLoader] = useState(false);
  const pathname = usePathname();
  const isOldSite = pathname === "/old" || pathname?.startsWith("/old/");
  const isV3OwnChromePage =
    pathname === "/" ||
    V3_OWN_CHROME_PREFIXES.some(
      (prefix) => pathname === prefix || pathname?.startsWith(`${prefix}/`),
    );

  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister();
        }
      });
      if ("caches" in window) {
        caches.keys().then((keys) => {
          for (const key of keys) {
            caches.delete(key);
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    if (pathname !== "/old") {
      showLoader && setShowLoader(false);
      sessionStorage.setItem("hasLoaded", "true");
      return;
    }
    const hasLoaded = sessionStorage.getItem("hasLoaded");

    if (!hasLoaded) {
      setShowLoader(true);

      setTimeout(() => {
        sessionStorage.setItem("hasLoaded", "true");
      }, 2500);
    }
  }, [pathname, showLoader]);

  return (
    <>
      {pathname === "/old" && showLoader && <LoadingScreen />}

      {isOldSite && <InstallPWA />}

      <GsapErrorHandler />
      <LenisProvider>
        {isOldSite ? <Navbar /> : !isV3OwnChromePage && <HomeV3Navbar />}
        {!isOldSite && !isV3OwnChromePage && (
          <div className="v3-global-header-spacer" aria-hidden="true" />
        )}
        {children}
        {isOldSite ? <Footer /> : !isV3OwnChromePage && <HomeV3Footer />}
      </LenisProvider>
      <GTM />
    </>
  );
}
