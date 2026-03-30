import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/context/ThemeContext";
import TopNav from "@/components/ui/TopNav";
import { AppContextProvider } from "@/context/AppContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tactical Lens",
  description: "Premier League stats by Tactical Lens",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <ThemeProvider>
        <AppContextProvider>
          <body className="min-h-full">
            <main className="flex flex-col container max-w-[1200px] flex flex-col mx-auto">
              <TopNav />
              {children}
            </main>
          </body>
        </AppContextProvider>
      </ThemeProvider>
    </html>
  );
}
