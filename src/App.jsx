import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Buses from "./components/Buses";
import Seats from "./components/Seats";
import MyBooking from "./components/MyBooking";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/seats" element={<Seats />} />
        <Route path="/booking" element={<MyBooking />} />
      </Routes>
    </>
  )
}
