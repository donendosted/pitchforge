import "./globals.css";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
export const metadata: Metadata = { title:"PitchForge — Code to cinematic launch", description:"Your code deserves a better introduction." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><ClerkProvider>{children}</ClerkProvider></body></html> }
