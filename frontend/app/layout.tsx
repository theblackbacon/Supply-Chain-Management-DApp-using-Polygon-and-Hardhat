import type { Metadata } from "next";
import { Space_Grotesk, Fraunces } from "next/font/google";
import "./globals.css";

const headingFont = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"]
});

const bodyFont = Fraunces({
  variable: "--font-body",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Supply Chain DApp | Polygon",
  description: "Decentralized, tamper-proof supply chain tracking on Polygon"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-8">
          <header className="panel mb-6 flex flex-wrap items-center justify-between gap-4 fade-up">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-ink [font-family:var(--font-heading)]">
                Polygon Supply Chain DApp
              </h1>
              <p className="mt-1 text-sm text-slate-700 [font-family:var(--font-body)]">
                Transparent product journey from manufacturer to customer
              </p>
            </div>
            <p className="rounded-full bg-white/55 px-4 py-2 text-sm font-semibold text-slate-800 [font-family:var(--font-body)]">
              Hassan Mustafa - 22L-6871
            </p>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="mt-6 panel fade-up">
            <p className="text-center text-sm text-slate-800 [font-family:var(--font-body)]">
              Hassan Mustafa - 22L-6871
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}