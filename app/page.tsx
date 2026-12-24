import Closing from "./components/Closing";
import Control from "./components/Control";
import Faq from "./components/Faq";
import Gains from "./components/Gains";
import Hero from "./components/Hero";
import MeetCleo from "./components/MeetCleo";
import MobileCta from "./components/MobileCta";
import Nav from "./components/Nav";
import Options from "./components/Options";
import Pricing from "./components/Pricing";
import Problem from "./components/Problem";
import Proof from "./components/Proof";
import RevealObserver from "./components/RevealObserver";
import Stats from "./components/Stats";
import Tour from "./components/Tour";
import Who from "./components/Who";

/* The page reads like a short book: ink covers (Hero, Closing) wrap paper chapters. */
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Proof />
        <Problem />
        <MeetCleo />
        <Tour />
        <Stats />
        <Options />
        <Control />
        <Gains />
        <Who />
        <Pricing />
        <Faq />
      </main>
      <Closing />
      <MobileCta />
      <RevealObserver />
    </>
  );
}
