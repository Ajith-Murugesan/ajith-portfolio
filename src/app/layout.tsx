import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ajith M | AI & Generative AI Engineer",
    template: "%s | Ajith M",
  },
  description:
    "Portfolio of Ajith M, an AI Engineer specializing in Generative AI, LLMs, RAG, AI agents, Python, FastAPI, LangChain, and Google Vertex AI Gemini.",
  keywords: ["AI Engineer", "Generative AI Engineer", "LLM Engineer", "RAG Engineer", "AI Agent Developer", "Python Developer", "FastAPI Developer", "Ajith M"],
  metadataBase: new URL("https://ajith-portfolio.vercel.app"),
  openGraph: {
    title: "Ajith M | AI & Generative AI Engineer",
    description:
      "AI Engineer building Generative AI, LLM, RAG, and multi-agent applications with Python, FastAPI, LangChain, and Vertex AI Gemini.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Ajith M | AI & Generative AI Engineer",
    description:
      "AI Engineer building Generative AI, LLM, RAG, and multi-agent applications.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
