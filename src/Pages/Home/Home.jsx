import React from "react";
import Layout from "../../Components/Layout";
import "../../Styles/Home.css";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";

function Home() {
  return (
    <Layout>
      {/* Home Section hero banner */}
       <Section1 />

      {/* Home section About */}
      <Section2 />

      {/* home menu */}
       <Section3 />

    </Layout>
  );
}

export default Home;