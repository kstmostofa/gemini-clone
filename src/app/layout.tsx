import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gemini Clone - AI Chat Assistant",
  description: "A modern AI chat interface powered by Google's Gemini AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light';
                const root = document.documentElement;
                root.classList.add(theme);
                root.style.colorScheme = theme;
                root.setAttribute('data-theme', theme);
                
                // Add loaded class after a brief delay to enable transitions
                setTimeout(() => {
                  root.classList.add('loaded');
                }, 100);
              } catch (e) {
                document.documentElement.classList.add('light');
                setTimeout(() => {
                  document.documentElement.classList.add('loaded');
                }, 100);
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
