import { Nav } from "../components/site/nav";
import { Hero } from "../components/site/hero";
import { Catalog } from "../components/site/catalog";
import { Stats } from "../components/site/stats";
import { Story } from "../components/site/story";
import { Reviews } from "../components/site/reviews";
import { Contact } from "../components/site/contact";
import { Footer } from "../components/site/footer";
import { readyToEat, frozen } from "../data";

export default function Index() {
  return (
    <main className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Catalog
        id="ready-to-eat"
        eyebrow="Ready to Eat"
        title="Heat, serve, savour."
        subtitle="Restaurant-style Indian gravies and classics, sealed fresh and ready in minutes."
        products={readyToEat}
      />
      <Stats />
      <Catalog
        id="frozen"
        eyebrow="Frozen Range"
        title="Crispy comfort, frozen fresh."
        subtitle="Samosas and parathas with that just-made taste, whenever the craving hits."
        products={frozen}
        alt
      />
      <Story />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
