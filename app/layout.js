import { Itim, Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export const metadata = {
  title: "LocaTunisie",
  description:
    "Louez facilement des logements partout en Tunisie, à petits prix et en toute confiance.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${itim.variable} ${montserrat.variable} ${openSans.variable}`}
    >
      <body>
        <Header/> <NavBar/>
        {children}<Footer/> </body>
    </html>
  );
}