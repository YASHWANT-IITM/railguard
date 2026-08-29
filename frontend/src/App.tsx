import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Journey from "./pages/Journey";
import BillCheck from "./pages/BillCheck";
import Navbar from "./components/Navbar";
import Auth from "./pages/Auth";
import ReportOvercharge from "./pages/ReportOvercharge";
import UploadBill from "./pages/UploadBill";
import ComplaintStatus from "./pages/ComplaintStatus";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/bill-check" element={<BillCheck />} />
        <Route path="/report-overcharge" element={<ReportOvercharge />} />
        <Route path="/upload-bill" element={<UploadBill />} />
        <Route path="/complaint-status" element={<ComplaintStatus />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
