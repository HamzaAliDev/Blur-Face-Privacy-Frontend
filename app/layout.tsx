import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";



const _geist = Geist({ subsets: ["latin"] })


export const metadata: Metadata = {
  title: "Face Blur Privacy Tool | Protect Your Privacy",
  description: "An open-source tool to automatically blur faces in images and videos, ensuring your privacy is protected online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${_geist.className} antialiased`}
      >
        <Theme>   
          {children}
        </Theme>
      </body>
    </html>
  );
}
