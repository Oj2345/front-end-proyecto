import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/DetalleProducto.css";
import * as productsService from "../services/productsService";

function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const fetchProducto = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await productsService.getProductById(id);
        setProducto(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <Link to="/catalogo" className="btn-back">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="error-container">
        <h2>Producto no encontrado</h2>
        <Link to="/catalogo" className="btn-back">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const tallas = ["S", "M", "L", "XL"];

  return (
    <div className="detalle-wrapper">
      <Link to="/catalogo" className="btn-back-link">
        ← Volver al catálogo
      </Link>

      <div className="detalle-container">
        <div className="detalle-imagen">
          <img
            src={producto.imagen || "/placeholder.jpg"}
            alt={producto.nombre}
            onError={(e) => {
              e.target.src = "/placeholder.jpg";
            }}
          />
        </div>

        <div className="detalle-info">
          <h1>{producto.nombre}</h1>

          <div className="precio-section">
            {producto.tieneDescuento && producto.precioAnterior && (
              <span className="precio-anterior">
                {formatPrice(producto.precioAnterior)}
              </span>
            )}
            <p className="precio">{formatPrice(producto.precio)}</p>
          </div>

          {producto.descripcion && (
            <div className="descripcion">
              <h3>Descripción</h3>
              <p>{producto.descripcion}</p>
            </div>
          )}

          <div className="metadata">
            {producto.categoria && (
              <p>
                <strong>Categoría:</strong> {producto.categoria}
              </p>
            )}
            {producto.marca && (
              <p>
                <strong>Marca:</strong> {producto.marca}
              </p>
            )}
            <p>
              <strong>Stock:</strong>{" "}
              {producto.stock > 0 ? (
                <span className="stock-disponible">
                  {producto.stock} unidades disponibles
                </span>
              ) : (
                <span className="sin-stock">Sin stock</span>
              )}
            </p>
            {producto.valoracion > 0 && (
              <p>
                <strong>Valoración:</strong> {producto.valoracion}/5 ({producto.numReviews} reseñas)
              </p>
            )}
          </div>

          <h3>Tallas</h3>
          <div className="tallas">
            {tallas.map((t) => (
              <button
                key={t}
                className={selectedSize === t ? "selected" : ""}
                onClick={() => setSelectedSize(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            className="btn-carrito"
            disabled={producto.stock <= 0}
            onClick={() => alert("Funcionalidad de carrito en desarrollo")}
          >
            {producto.stock > 0 ? "Añadir al carrito" : "Sin stock"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetalleProducto;
