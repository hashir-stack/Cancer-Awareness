import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="h-full bg-richblack-800">
      <Header />
      <div className="w-11/12 mx-auto px-2 py-3 flex flex-col justify-center items-center">
        <HeroSection />
      </div>
       <Footer />
    </div>
  );
};

export default App;
