import "./App.css";
import Header from "./components/header/Header";
import wallpaper from "./assets/images/main.jpg";
import Content from "./components/content/Content";
// import  ManagementBar  from "./components/searchBar/ManagementBar";

function App() {
  return (
    <>
   
    <div className="MainContainer">
      <img src={wallpaper} className="background-image" alt="" />
      <Header />
       <Content />
        {/* <ManagementBar /> */}
     
    </div>
   
     </>
  );
}

export default App;
