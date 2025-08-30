import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Masters from "./components/Masters";
import Meditation from "./components/Meditation";
import Wisdom from "./components/Wisdom";
import Footer from "./components/Footer";
import FadeInSection from "./components/FadeInSection";

function BackgroundEffects() {
  return (
    <>
      {/* Floating orbs */}
      <div className="orb"></div>
      <div className="orb"></div>
      <div className="orb"></div>

      {/* Floating mandalas */}
      <img src="/images/mandala1.png" className="mandala mandala1" alt="Mandala 1" />
      <img src="/images/mandala2.png" className="mandala mandala2" alt="Mandala 2" />
      <img src="/images/mandala3.png" className="mandala mandala3" alt="Mandala 3" />
    </>
  );
}

function App() {
  return (
    <div className="background">
      <BackgroundEffects />
      <Navbar />

      <main>
        <section id="hero">
          <FadeInSection><Hero /></FadeInSection>
        </section>

        <section id="masters">
          <FadeInSection><Masters /></FadeInSection>
        </section>

        <section id="meditation">
          <FadeInSection><Meditation /></FadeInSection>
        </section>

        <section id="wisdom">
          <FadeInSection><Wisdom /></FadeInSection>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
