import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import SidebarLayout from "@/components/layout/SidebarLayout";
import HomePage from "@/pages/HomePage";
import Dashboard from "@/pages/Dashboard";
import CreateVideo from "@/pages/CreateVideo";
import MyVideos from "@/pages/MyVideos";
import Characters from "@/pages/Characters";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route element={<SidebarLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-video" element={<CreateVideo />} />
            <Route path="/my-videos" element={<MyVideos />} />
            <Route path="/characters" element={<Characters />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
