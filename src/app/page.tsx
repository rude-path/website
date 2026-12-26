import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { site } from "@/config/site";
import { getWhatsAppUrl } from "@/server/env";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const whatsappUrl = getWhatsAppUrl(site.whatsappMessage);
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Faq />
        <Contact whatsappUrl={whatsappUrl} />
      </main>
      <Footer whatsappUrl={whatsappUrl} />
    </>
  );
}
