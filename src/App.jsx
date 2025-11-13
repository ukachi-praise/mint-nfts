import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import React from "react";
import Explore from "./pages/Explore";

function App() {

  return (
    <div className="min-h-screen bg-[#090d09] text-white">
      <Navbar />
      <Explore />
      <Footer/>
      {/* Other components can be added here */}
    </div>
  );
}
export default App;