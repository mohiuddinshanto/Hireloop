import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


import Navbarsection from "@/components/Navbarsection";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "HireLoop | Find your next opportunity",
    template: "%s | HireLoop",
  },
  description: "Find open roles, connect with hiring companies, and take the next step in your career with HireLoop.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbarsection/>
        <main>{children}</main>
        <Footer/>
        <Toaster />
        </body>
    </html>
  );
}
