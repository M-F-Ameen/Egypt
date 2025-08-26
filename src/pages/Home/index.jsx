import React from "react";
import Header from "../../components/header/Header";
import Content from "../../components/content/Content";
import wallpaper from "../../assets/images/main.jpg";
// import './Home.css';

const Home = () => (
  <div className="MainContainer">
    <img src={wallpaper} className="background-image" alt="" />
    <Header />
    <Content />
    {/* <ManagementBar /> */}
  </div>
);

export default Home;
