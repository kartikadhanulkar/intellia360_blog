import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: { default: "Discover | Intellia360", template: "%s | Intellia360" }, description: "Explore educational articles, ideas, activities and learning experiences with Intellia360.", metadataBase: new URL("https://intellia360.com") };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
