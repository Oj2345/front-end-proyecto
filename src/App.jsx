import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Catalogo from "./pages/Catalogo";
import DetalleProducto from "./pages/DetalleProducto";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/detalle/:id" element={<DetalleProducto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
