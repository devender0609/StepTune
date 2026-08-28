import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:"StepTune AI Choreographer",description:"Create, learn and rehearse original choreography made for your song and your people.",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
