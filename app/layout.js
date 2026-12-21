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
  title: "John Oduor | Frontend Developer in Nairobi",
  description:
    "Portfolio of John Oduor, a frontend web developer from Nairobi, Kenya, building responsive web apps with React and Next.js.",
  openGraph: {
    title: "John Oduor | Frontend Developer in Nairobi",
    description:
      "Frontend web developer from Nairobi, Kenya. Explore my projects built with React and Next.js.",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8
        overflow-x-hidden bg-white text-black dark:bg-darkTheme dark:text-white`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}