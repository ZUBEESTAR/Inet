import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Industries from './Industries';
import About from './About';
import Contact from './Contact';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Industries />
      <About />
      <Contact />
    </>
  );
};

export default HomePage;