import { LayoutPageWrapper } from "@/components/layout";
import "../styles/globals.css";
import Head from "next/head";
import { ToastContainer } from "react-toastify";

//const poppins = Poppins({ weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900",], subsets: ["latin"] });
export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Zan Vision Labs</title>
      </Head>
      <LayoutPageWrapper>
        <ToastContainer />
        <Component {...pageProps} />
      </LayoutPageWrapper>
    </>
  );
}
