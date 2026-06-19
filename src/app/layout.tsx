import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { ThemeProvider } from "../context/ThemeContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atiendriya Verma | Data Analyst & Full-Stack Developer",
  description: "Official portfolio of Atiendriya Verma, a Data Analyst and Full-Stack Developer specializing in Python, Django, SQL, Power BI, and Machine Learning.",
  keywords: [
    "Atiendriya Verma",
    "Data Analyst",
    "Full-Stack Developer",
    "Python",
    "Django",
    "SQL",
    "Power BI",
    "Machine Learning",
    "Portfolio"
  ],
  authors: [{ name: "Atiendriya Verma" }],
  creator: "Atiendriya Verma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://atiendriya.dev",
    title: "Atiendriya Verma | Data Analyst & Full-Stack Developer",
    description: "Official portfolio of Atiendriya Verma, a Data Analyst and Full-Stack Developer specializing in Python, Django, SQL, Power BI, and Machine Learning.",
    siteName: "Atiendriya Verma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atiendriya Verma | Data Analyst & Full-Stack Developer",
    description: "Official portfolio of Atiendriya Verma, a Data Analyst and Full-Stack Developer specializing in Python, Django, SQL, Power BI, and Machine Learning.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-500">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
