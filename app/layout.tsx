import "./globals.css"

import { Toaster } from "sonner"

import { Container } from "@/app/components/global/Container";
import { Header } from "@/app/components/global/Header";
import { Nav } from "@/app/components/global/Nav";
import { Footer } from "@/app/components/global/Footer";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Container>
          <Header />
          <Nav />
          <main className="min-h-screen">
            {children}
          </main>
        </Container>
        

        <Footer />

        <Toaster
          richColors
          position="top-right"
        />
      </body>
    </html>
  )
}