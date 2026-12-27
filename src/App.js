import React, { useEffect } from "react"; 
import AppRoutes from "./AppRoutes";
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import { Toaster } from "sonner";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



function App() {
  useEffect(() => { AOS.init(); }, []);
  
useEffect(() => { 
  toast.info("Welcome to Pankaj's Portfolio!", {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
}, []);

  return (
    <>
      <ToastContainer
        position="top-right"
        style={{ zIndex: 2147483647 }}
      />
      <Toaster
        position="top-right"
        reverseOrder={false}
        style={{ zIndex: 2147483646 }}
      />
      <AppRoutes />
    </>
  );
}
 
export default App;
