import type { Metadata } from "next"
import { IntegratedProjects } from "@/components/integrated-projects"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { BlogSection } from "@/components/blog-section"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

const title = "Assessoria Industrial e Regulatória | Viabilizze"
const description = "Assessoria para indústrias de alimentos e bebidas: legalização, ANVISA, MAPA, importação, desenvolvimento de produtos, gestão industrial e adequação técnica."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: "/", siteName: "Viabilizze", locale: "pt_BR" },
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <IntegratedProjects />
      <Services />
      <BlogSection />
      <Contact />
      <Footer />
    </main>
  )
}

