
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/shared/whatsapp-button';
import { ChatbotWidget } from '@/components/shared/chatbot-widget';
import './globals.css';
import { siteConfig } from '@/lib/data';
import Script from 'next/script';
import { CartProvider } from '@/context/cart-context';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: {
    default: "Alharby Dates Farm | Premium Madinah Dates — Ajwa, Safawi, Sukkary",
    template: `%s | ${siteConfig.name}`,
  },
  description: "Premium Saudi dates from Madinah. Ajwa, Safawi, Sukkary Muftal & Rutab. USD pricing, export-grade quality, MOQ 50 kg. Request a wholesale quote or WhatsApp us.",
  icons: {
    icon: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFQLOsvgkIAcIHOcjANHbt6JeepNX4IoEz9M9OiAPe0cYzTvNaAnoBerc8b4ZEcwIJsVi5yh5nnddO6Nt5sj_m_JW3Hykz1rrGlMpf6w8lLklgh0tj4tL-NkWxykrpDNMfnE44dGXP_IpiYa-y3gyJlFRotq-mZMrIHglecpGxNEz7JRY9Z6ieKMVFlHU/s1600/Screenshot%20Tool%20by%20cloudHQ%2011_13_2025%204_32_25%20PM.png',
  },
  viewport: {
    width: 1024,
    userScalable: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Alharby Dates Farm',
    url: 'https://alharbydates.com', // Replace with actual URL
    logo: 'https://alharbydates.com/logo.png', // Replace with actual logo URL
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+966-53-017-2025',
      contactType: 'Customer Service',
      email: 'Alharbydatesfarm@gmail.com',
    },
    sameAs: [
      'https://www.facebook.com/Alharbydatesfarm',
      'https://www.tiktok.com/@Alharbydatesfarm',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Madinah',
      addressCountry: 'SA',
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Lato:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              const gtranslateSettings = {
                "default_language": "en",
                "native_language_names": true,
                "languages": ["en", "ur", "fr", "de", "it", "es", "nl", "pt", "tr"],
                "wrapper_selector": ".gtranslate_wrapper",
                "flag_style": "3d"
              };
            `,
          }}
        />
        <Script
          strategy="afterInteractive"
          src="https://cdn.gtranslate.net/widgets/latest/float.js"
          defer
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <CartProvider>
            <div className="gtranslate_wrapper"></div>
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <main className="flex-1 fade-in">{children}</main>
              <Footer />
            </div>
            <WhatsAppButton />
            <ChatbotWidget />
            <Toaster />
          </CartProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
