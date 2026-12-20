import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";

const outfit = Outfit ({
  subsets: ["latin"], weight: ["400", "500", "600", "700"]
});

const ovo = Ovo ({
  subsets: ["latin"], weight: ["400"]
});


export const metadata = {
  title: "John-portfolio",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8
        overflow-x-hidden bg-white text-black dark:bg-neutral-950 dark:text-white`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}