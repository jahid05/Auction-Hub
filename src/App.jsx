import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer, toast } from "react-toastify";

const App = () => {
  return (
    <div>
      <Navbar/>
      <Home />
      <Footer/>
    </div>
  );
};

export default App;
