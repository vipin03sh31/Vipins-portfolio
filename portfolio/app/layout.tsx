import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-standard-normal.woff2",
  variable: "--display", weight: "100 1000", display: "swap",
});
const mono = localFont({
  src: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
  variable: "--mono", weight: "500", display: "swap",
});
const title = "Vipin Sharma — Software & Full-Stack Developer";
const description = "Explore Vipin Sharma’s full-stack applications, Python tools and SQL analytics projects, internship at Cantilever Technologies and engineering studies at MAIT, Delhi.";
export const metadata: Metadata = {
  title, description, authors: [{name: "Vipin Sharma"}],
  openGraph: { title, description, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

const init = `try{document.documentElement.dataset.theme=localStorage.getItem('vs-theme')==='light'?'light':'dark'}catch{}
if((!location.hash||location.hash==='#home')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='true'}`;
export default function RootLayout({children}: {children:React.ReactNode}) {
  return (
    <html lang="en" className={display.variable+" "+mono.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html:init}} /></head>
      <body>{children}</body>
    </html>
  );
}
