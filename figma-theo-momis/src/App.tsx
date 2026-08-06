import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import PromoPage from "./pages/PromoPage";
import GeraiPage from "./pages/GeraiPage";
import KontakPage from "./pages/KontakPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/promo" element={<PromoPage />} />
        <Route path="/gerai" element={<GeraiPage />} />
        <Route path="/kontak" element={<KontakPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
