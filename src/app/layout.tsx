import type { Metadata, Viewport } from "next";

import "./globals.css";

const plusJakartaSans = {
  variable: "--font-plus-jakarta",
};

const jetbrainsMono = {
  variable: "--font-jetbrains-mono",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 0.5,
  maximumScale: 5,
  userScalable: true,
};


export const metadata: Metadata = {
  metadataBase: new URL("https://nextsem.online"),
  title: {
    default: "Full Stack Web Development Course & Roadmap 2026 | Nextsem",
    template: "%s | Nextsem Full Stack Web Dev",
  },
  description: "Complete 100% free Full-Stack Web Development curriculum. Master HTML5, CSS3, JavaScript ES6+, React 19, Node.js REST APIs, Windows 11 tools, and 50-Day Practical Coding Labs with live GitHub verification.",
  keywords: [
    "full stack web development",
    "full stack web developer roadmap 2026",
    "learn web development free",
    "html css javascript tutorial",
    "react 19 for beginners",
    "nodejs express rest api",
    "windows cmd terminal developer guide",
    "vscode windows 11 web dev setup",
    "50 days coding lab github verification",
    "free coding projects with source code"
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Full Stack Web Development Course & Roadmap 2026 | Nextsem",
    description: "Free comprehensive Full-Stack Web Development learning platform from first principles to deployment. React 19, Node.js, and 50-Day Coding Labs.",
    url: "https://nextsem.online",
    siteName: "Nextsem Academy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Full Stack Web Development Roadmap 2026" }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@nextsem",
    title: "Full Stack Web Development Course & Roadmap 2026",
    description: "Master HTML5, CSS3, JavaScript, React 19, and Node.js with interactive labs and live GitHub verified projects.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "FjEmb6Ud3RTb754EJVil2PWI7iZoNiNs-C--fAatkzo",
  },
  alternates: {
    canonical: "https://nextsem.online",
  },
  category: "education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "google-adsense-account": "ca-pub-5947565211927754",
  },
};



import Script from "next/script";
import { ThemeProvider } from "../components/ThemeProvider";
import { ProgressProvider } from "../context/ProgressContext";
import BottomNavigation from "../components/BottomNavigation";
import LoggedInUnifiedShell from "../components/LoggedInUnifiedShell";
import AndroidBackButtonHandler from "../components/AndroidBackButtonHandler";
import CookieBanner from "../components/CookieBanner";


import TranslateWidget from "../components/TranslateWidget";
import { StudentProgressProvider } from "../context/StudentProgressContext";
import { CrossDeviceSyncProvider } from "../context/CrossDeviceSyncContext";
import SearchWidget from "../components/SearchWidget";
import GlobalNavigationWidget from "../components/GlobalNavigationWidget";
import OnboardingTour from "../components/OnboardingTour";
import UpdateBanner from "../components/UpdateBanner";
import SplashScreen from "../components/SplashScreen";

import RateAppPrompt from "../components/RateAppPrompt";
import OfflineGuard from "../components/OfflineGuard";
import { FontScaleHydrator } from "../components/FontSizeControl";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans min-h-full flex flex-col bg-background text-foreground transition-colors`}>
        {/* Anti-Crash Stylesheet recovery & Theme Auto-Initializer script */}
        <Script
          id="theme-anti-crash-initializer"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />

        <Script
          id="amp-ad-script"
          async
          src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"
          custom-element="amp-ad"
          strategy="afterInteractive"
        />

        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5947565211927754"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* Google Tag Manager / Analytics */}
        <Script
          id="google-tag-manager"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KTW77S2R"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>





        <ThemeProvider
          attribute="class"
          themes={["light", "dark"]}
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ProgressProvider>
            <StudentProgressProvider>
              <CrossDeviceSyncProvider>
                <FontScaleHydrator />
                <OfflineGuard />
                <SplashScreen />

                <RateAppPrompt />
                <UpdateBanner />
                {/* LearningPathOnboardingModal removed as requested */}
                <LoggedInUnifiedShell>{children}</LoggedInUnifiedShell>
                <CookieBanner />
                <AndroidBackButtonHandler />
                <TranslateWidget />
                <SearchWidget />
                <GlobalNavigationWidget />

                <BottomNavigation />
              </CrossDeviceSyncProvider>
            </StudentProgressProvider>
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
