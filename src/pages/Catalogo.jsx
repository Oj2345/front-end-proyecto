import "../styles/Catalogo.css";
import { Link } from "react-router-dom";
import productoImg from "../assets/stay-ahead.webp";

function Catalogo() {
  return (
    <div className="catalogo-container">
      <h1 className="titulo">Nuestros productos</h1>

      <div className="catalogo-grid">
        <Link to="/detalle/1" className="producto-card">
          <img src={productoImg} alt="Producto" />
          <div className="producto-info">
            <h3>Camiseta oversize Edición No. 5</h3>
            <p>$50.000</p>
          </div>
        </Link>

        <div className="producto-card">
          <img src={productoImg} alt="Producto" />
          <div className="producto-info">
            <h3>Camiseta oversize Edición No. 5</h3>
            <p>$50.000</p>
          </div>
        </div>

        <div className="producto-card">
          <img src={productoImg} alt="Producto" />
          <div className="producto-info">
            <h3>Camiseta oversize Edición No. 5</h3>
            <p>$50.000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Catalogo;
