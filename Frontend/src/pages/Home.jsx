import React from "react";
import { Header, Statistics, CTA, Footer } from "../components";
import { About, Hero, PopularCourses } from "../sections";

const Home = () => {
  return (
    <>
      <Header />
      <main className="pt-24 overflow-x-hidden">
        <Hero />
        <Statistics />
        <About />
        <PopularCourses />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default Home;
