
import type {Metadata} from "next";import {Manrope,Sora} from "next/font/google";import "./globals.css";
import Header from "@/components/header";import Footer from "@/components/footer";import {CartProvider} from "@/components/cart-context";import WhatsAppFloat from "@/components/whatsapp-float";
const sora=Sora({subsets:["latin"],variable:"--font-sora",display:"swap"});
const manrope=Manrope({subsets:["latin"],variable:"--font-manrope",display:"swap"});
export const metadata:Metadata={title:"Cariocas Infocel | Acessórios e assistência técnica",description:"Protótipo demonstrativo de loja de acessórios para celulares e assistência técnica no Rio de Janeiro.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${sora.variable} ${manrope.variable}`}><CartProvider><Header/><main>{children}</main><Footer/><WhatsAppFloat/></CartProvider></body></html>}
