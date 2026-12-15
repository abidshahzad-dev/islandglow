import { Beds } from "@/components/beds";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { InfoStrip } from "@/components/info-strip";
import { Newsletter } from "@/components/newsletter";
import { Prices } from "@/components/prices";
import { Products } from "@/components/products";
import { Services } from "@/components/services";
import { Story } from "@/components/story";
import { Sunless } from "@/components/sunless";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <InfoStrip />
        <Services />
        <Beds />
        <Prices />
        <Sunless />
        <Products />
        <Story />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
