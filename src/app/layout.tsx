import { Inter } from 'next/font/google'
import type { Metadata } from "next";

import "./globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "TINote: Your hub for student notes",
  description: "A collaborative platform for students. Share and discover class notes, study guides, and valuable resources to help you succeed",
};

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={inter.className} lang="en">
      <body className='xl:overflow-y-hidden'>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
