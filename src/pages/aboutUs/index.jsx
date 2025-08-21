import React from "react";

import Header from "../../layout/Header";
import HeroAbout from "./components/HeroAbout";
import OurStory from "./components/OurStory";
import DriveUs from "./components/DriveUs";

function Index() {
  return (
    <>
      <Header />
      <HeroAbout />
      <OurStory/>
      <DriveUs/>
    </>
  );
}

export default Index;
