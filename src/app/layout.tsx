import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const fontInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fontOutfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interactive Wall Calendar",
  description: "A beautiful, premium interactive wall calendar component built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontInter.variable} ${fontOutfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {/* Animated Shader Background Layer */}
          <div className="shader-bg fixed inset-0 -z-50 pointer-events-none opacity-60 dark:opacity-40 transition-opacity" />
          
          <ThemeToggle />
          
          {/* Glassmorphic wrapper around children */}
          <main className="flex-1 flex flex-col relative z-0">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
