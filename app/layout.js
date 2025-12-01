import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

const font = Space_Grotesk({
 
  weight: ["300", "400","500", "600", "700"],
  subsets:["latin"]
});

export const metadata = {
  title: "Edufy",
  description: "E-Learning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body

        className={`${font.className} antialiased`}
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
