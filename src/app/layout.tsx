import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MODEX Solutions — AI, Blockchain, Security & Full-Stack Engineering',
  description:
    'MODEX Solutions — End-to-end engineering across AI, ML, DL, RAG, NLP, Generative AI, Agentic AI, Blockchain, Cyber Security, MERN, and Autonomous Workflow Systems.',
  icons: {
    icon: '/modex-logo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#070709] text-[#F5F4F8] antialiased selection:bg-[#C4B5FD]/25 selection:text-[#F5F4F8]">
        {children}
      </body>
    </html>
  );
}
