import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Ejemplos from "./pages/App";
import { StrictMode } from "react";

function App() {
  return (
    <StrictMode>
      <MainLayout >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ejemplos" element={<Ejemplos />} />
        </Routes>
      </MainLayout>

    </StrictMode>

  );
}

export default App;