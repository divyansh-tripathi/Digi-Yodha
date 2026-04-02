import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MainPage from "./pages/MainPage";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#041e3f] text-white">
      <Navbar />
      <MainPage />
      <Footer />
    </div>
  );
};

export default App;

