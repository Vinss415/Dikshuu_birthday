import "./globals.css";
import {Archivo,Playfair_Display,Italiana,Caveat} from "next/font/google";
const sans=Archivo({subsets:["latin"],variable:"--f-sans"});
const serif=Playfair_Display({subsets:["latin"],variable:"--f-serif",style:["normal","italic"]});
const display=Italiana({subsets:["latin"],weight:"400",variable:"--f-display"});
const hand=Caveat({subsets:["latin"],variable:"--f-hand"});
export const metadata={title:"Happy Birthday!",description:"A special birthday celebration"};
export const viewport={width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}){return <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable} ${hand.variable}`}><body>{children}</body></html>}
