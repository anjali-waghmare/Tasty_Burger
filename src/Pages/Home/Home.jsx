import React from "react";
import Layout from "../../Components/Layout";
import "../../Styles/Home.css";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";
import Section7 from "./Section7";

const Home = () => {
  return (
    <Layout>
      {/* Home Section hero banner */}
       <Section1 />

      {/* Home section About */}
      <Section2 />

      {/* home menu */}
       <Section3 />

      {/* home promotion */}
       <Section4 />

      {/* home shop */}
       <Section5 />

       {/* home blog */}
       <Section6 />

       {/* home blog */}
       <Section7 />

    </Layout>
  );
}

export default Home;