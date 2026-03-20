import React from "react";
import Layout from "../../Components/Layout";
import "../../Styles/Home.css";
import Section1 from "./Section1";

function Home() {
  return (
    <Layout>
      {/* Home Section hero banner */}
       <Section1 />
    </Layout>
  );
}

export default Home;