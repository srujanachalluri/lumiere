import Nav from "../components/Nav";
import Hero from "../sections/Hero";
import Invitation from "../sections/Invitation";
import Venue from "../sections/Venue";
import Atelier from "../sections/Atelier";
import Pricing from "../sections/Pricing";
import Closing from "../sections/Closing";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Invitation />
        <Venue />
        <Atelier />
        <Pricing />
        <Closing />
      </main>
    </>
  );
}
