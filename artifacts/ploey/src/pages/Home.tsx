import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyPloey from "@/components/WhyPloey";
import Contact from "@/components/Contact";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="relative w-full overflow-hidden bg-background">
        <div className="noise-overlay fixed inset-0 pointer-events-none mix-blend-overlay z-50 opacity-40"></div>
        <Hero />
        <Services />
        <WhyPloey />
        <Contact />
      </div>
    </Layout>
  );
}
