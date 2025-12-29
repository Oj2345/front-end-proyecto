import { useParams } from "react-router-dom";
import "../styles/detalleProducto.css";
import imagenProducto from "../assets/stay-ahead.webp";

function DetalleProducto() {
  const { id } = useParams();

  const producto = {
    id: 1,
    nombre: "Camiseta Reason Freedom",
    precio: 50000,
    imagen: imagenProducto,
    tallas: ["S", "M", "L", "XL"]
  };

  if (Number(id) !== producto.id) {
    return <h2>Producto no encontrado</h2>;
  }

  return (
    <div className="detalle-container">
      <div className="detalle-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <div className="detalle-info">
        <h1>{producto.nombre}</h1>
        <p className="precio">$ {producto.precio}</p>

        <h3>Tallas</h3>
        <div className="tallas">
          {producto.tallas.map(t => (
            <button key={t}>{t}</button>
          ))}
        </div>

        <button className="btn-carrito">
          Añadir al carrito
        </button>
      </div>
    </div>
  );
}

export default DetalleProducto;
