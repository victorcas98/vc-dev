import { lustria } from "@/lib/fonts";
import "./globals.css";
import Header from "@/components/layout/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head />
      <body className={`${lustria.className} w-full h-full min-h-screen flex flex-col items-center bg-background text-text`}>
        <Header />
        {children}
      </body>
    </html>
  );
}