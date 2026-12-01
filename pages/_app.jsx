import Head from "next/head";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import { FaWhatsapp } from "react-icons/fa";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../src/index.css";
import "../src/App.css";

const SceneCanvas = dynamic(() => import("../src/components/three/SceneCanvas"), { ssr: false });

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/923336005482"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-brand/30 bg-surface/90 text-mint shadow-[0_0_28px_rgba(61,220,151,.18)] backdrop-blur-xl transition duration-300 hover:scale-105 hover:border-brand focus:outline-none focus:ring-2 focus:ring-mint"
      title="Connect on WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden="true" />
    </a>
  );
}

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const siteUrl = "https://muhammadyousaf.vercel.app";
  const pathname = (router.asPath || "/").split("?")[0];
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const canonicalUrl = `${siteUrl}${normalizedPath === "/" ? "/" : normalizedPath}`;

  return (
    <>
      <SceneCanvas />
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050806" />
        <title>Muhammad Yousaf | Full Stack Developer & AI Automation Expert</title>
        <meta
          name="description"
          content="Portfolio of Muhammad Yousaf, Full Stack Developer specializing in MERN stack, AI automation, and scalable web applications."
        />
        <meta name="robots" content="index, follow" />
        <meta name="google-site-verification" content="8ef289258f8176c7" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Muhammad Yousaf Portfolio" />
        <meta property="og:title" content="Muhammad Yousaf | Full Stack Developer & AI Automation Expert" />
        <meta
          property="og:description"
          content="Portfolio of Muhammad Yousaf: React, Node.js, MERN stack, AI automation, and business-focused web solutions."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content="https://muhammadyousaf.vercel.app/images/yousaf.jpeg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Muhammad Yousaf | Full Stack Developer & AI Automation Expert" />
        <meta
          name="twitter:description"
          content="Portfolio of Muhammad Yousaf: MERN stack development, AI automation, and scalable web applications."
        />
        <meta name="twitter:image" content="https://muhammadyousaf.vercel.app/images/yousaf.jpeg" />
        <link rel="canonical" href={canonicalUrl} />
      </Head>
      <div className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <Header />
        <Component {...pageProps} />
        <WhatsAppFloat />
        <Footer />
      </div>
    </>
  );
}
