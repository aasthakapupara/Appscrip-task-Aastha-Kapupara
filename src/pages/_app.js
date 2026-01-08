import { Outfit } from "next/font/google";
import { AppProvider } from "../context/AppContext";
import "../styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function App({ Component, pageProps }) {
  return (
    <AppProvider>
    <main className={outfit.className}>
      <Component {...pageProps} />
    </main>
    </AppProvider>
  );
}

