import { Nav } from "@/components/interactive";
import {
  Hero,
  DesignerIndex,
  NowAt180,
  Archive,
  Collection,
  ObjectStory,
  Room,
  Events,
  Visit,
  About,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <DesignerIndex />
      <NowAt180 />
      <Archive />
      <Collection />
      <ObjectStory />
      <Room />
      <Events />
      <Visit />
      <About />
      <Footer />
    </main>
  );
}
