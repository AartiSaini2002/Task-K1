import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";
import FormPage from "./components/FormPage";
import Catalog from "./components/Catalog";
import EntriesListPage from "./components/EntriesListPage";




function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/entries" element={<EntriesListPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
