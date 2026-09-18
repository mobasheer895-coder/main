import Footer from "@/components/Footer/Footer";
import "./globals.css";
import NavBar from "@/components/navBar/page";
import {ReduxProvider } from "@/components/provider/ReduxProvider";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-full flex flex-col">
      <NavBar/>
        <ReduxProvider>
          {children}
        </ReduxProvider>
        <Footer/>
      </body>
    </html>
  );
}
