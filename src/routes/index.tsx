import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/Navbar";
import { Hero } from "~/components/Hero";
import { HowItWorks } from "~/components/HowItWorks";
import { Features } from "~/components/Features";
import { Pricing } from "~/components/Pricing";
import { FAQ } from "~/components/FAQ";
import { FooterCTA } from "~/components/FooterCTA";
import { Footer } from "~/components/Footer";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <FAQ />
      <FooterCTA />
      <Footer />
    </>
  );
}
