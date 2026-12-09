import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProvider from "@/components/ScrollProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
import LucyButton from "@/components/LucyButton";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Variable.ttf",
  variable: "--font-plus-jakarta",
  weight: "300 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  weight: "300 600",
  display: "swap",
});

const playfairDisplay = localFont({
  src: "./fonts/PlayfairDisplay-Variable.ttf",
  variable: "--font-playfair",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Narayan Jethwani — Pune & Online Homeopathy Care",
  description: "Physician-led individualized homeopathic care in Baner, Pune & online. Transparent care pathways, structured follow-up and evidence-based consultations.",
  alternates: {
    canonical: "https://homeo.healthcare",
  },
  manifest: "/manifest.json",
  keywords: [
    "Homeopathy",
    "Futuristic Healthcare",
    "Personalized Healing",
    "Dr Narayan Jethwani",
    "Skin Disorders Treatment",
    "Respiratory Care",
    "Arthritis Homeopathy",
    "Holistic Wellness"
  ],
  authors: [{ name: "Dr. Narayan Jethwani" }],
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", type: "image/x-icon" },
      { url: "/icon.png?v=3", type: "image/png", sizes: "32x32" }
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/icon.png?v=3",
  },
  openGraph: {
    title: "Homeo Healthcare | Advanced Homeopathic Care for Modern Life",
    description: "Physician-led individualized homeopathic care with transparent pathways and structured follow-up.",
    url: "https://homeo.healthcare",
    siteName: "Homeo Healthcare",
    locale: "en_US",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const host = headersList.get("host") || "";
  const isPortal = host.includes("portal.homeo.healthcare");
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var activeTheme = theme || 'light';
                  if (activeTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                if (window.location.pathname.startsWith('/admin')) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for (var i = 0; i < registrations.length; i++) {
                      registrations[i].unregister();
                    }
                  });
                } else {
                  var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
                  if (!isSafari) {
                    var registerSW = function() {
                      navigator.serviceWorker.register('/sw.js').then(function(reg) {
                        console.log('Homeo Healthcare ServiceWorker registered on scope: ', reg.scope);
                      }).catch(function(err) {
                        console.error('ServiceWorker registration failed: ', err);
                      });
                    };
                    if (document.readyState === 'complete' || document.readyState === 'interactive') {
                      registerSW();
                    } else {
                      window.addEventListener('load', registerSW);
                    }
                  }
                }
              }
            `
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-pearl text-[#1A2421]">
        <ScrollProvider>
          <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between">
            {/* Navigation Bar */}
            {!isPortal && <Navbar />}

            {/* Main Content Area */}
            <main className="relative z-10 w-full flex-grow">
              {children}
            </main>

            {/* Futuristic Minimal Footer */}
            {!isPortal && <Footer />}

            {/* Floating WhatsApp Quick-Chat Action */}
            {!isPortal && <WhatsAppButton />}

            {/* Floating Lucy Assistant Action */}
            {!isPortal && <LucyButton />}

            {/* Sticky Mobile Consultation Bar */}
            {!isPortal && <StickyMobileCTA />}
          </div>
        </ScrollProvider>
      </body>
    </html>
  );
}
