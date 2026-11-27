import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/navlinks";
import { Footer } from "../components/footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Car Blog",
  description: "A Blog about cars",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${plusJakartaSans.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full border-0 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-full mx-auto w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
