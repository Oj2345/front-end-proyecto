import "../styles/Catalogo.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import * as productsService from "../services/productsService";

function Catalogo() {
  const { logout } = useAuth();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
  const [ordenamiento, setOrdenamiento] = useState("");

  // Fetch products
  useEffect(() => {
    const fetchProductos = async () => {
      setLoading(true);
      setError(null);

      try {
        const filters = {
          page: paginaActual,
          limit: 12
        };

        if (categoriaSeleccionada) {
          filters.categoria = categoriaSeleccionada;
        }

        if (ordenamiento) {
          filters.ordenar = ordenamiento;
        }

        const data = await productsService.getAllProducts(filters);
        setProductos(data.productos);
        setTotalPaginas(data.totalPaginas);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, [paginaActual, categoriaSeleccionada, ordenamiento]);

  // Fetch categories
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await productsService.getCategories();
        setCategorias(data);
      } catch (err) {
        console.error("Error al cargar categorías:", err);
      }
    };

    fetchCategorias();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  const handleCategoriaChange = (e) => {
    setCategoriaSeleccionada(e.target.value);
    setPaginaActual(1); // Reset to first page when filter changes
  };

  const handleOrdenamientoChange = (e) => {
    setOrdenamiento(e.target.value);
    setPaginaActual(1);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={() => window.location.reload()}>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="catalogo-container">
      <div className="catalogo-header">
        <h1 className="titulo">Nuestros productos</h1>
        <button className="logout-btn" onClick={handleLogout}>Cerrar Sesión</button>
      </div>

      <div className="filtros">
        <select value={categoriaSeleccionada} onChange={handleCategoriaChange}>
          <option value="">Todas las categorías</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>

        <select value={ordenamiento} onChange={handleOrdenamientoChange}>
          <option value="">Ordenar por</option>
          <option value="precio_asc">Precio: Menor a Mayor</option>
          <option value="precio_desc">Precio: Mayor a Menor</option>
          <option value="nombre_asc">Nombre: A-Z</option>
          <option value="nombre_desc">Nombre: Z-A</option>
          <option value="nuevo">Más Nuevos</option>
          <option value="popular">Más Populares</option>
        </select>
      </div>

      {productos.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron productos</p>
        </div>
      ) : (
        <>
          <div className="catalogo-grid">
            {productos.map((producto) => (
              <Link
                key={producto._id}
                to={`/detalle/${producto._id}`}
                className="producto-card"
              >
                <img
                  src={producto.imagen || "/placeholder.jpg"}
                  alt={producto.nombre}
                  onError={(e) => {
                    e.target.src = "/placeholder.jpg";
                  }}
                />
                <div className="producto-info">
                  <h3>{producto.nombre}</h3>
                  <div className="precio-container">
                    {producto.tieneDescuento && producto.precioAnterior && (
                      <span className="precio-anterior">
                        {formatPrice(producto.precioAnterior)}
                      </span>
                    )}
                    <p className="precio">{formatPrice(producto.precio)}</p>
                  </div>
                  {producto.stock <= 0 && (
                    <span className="sin-stock">Sin stock</span>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {totalPaginas > 1 && (
            <div className="paginacion">
              <button
                disabled={paginaActual === 1}
                onClick={() => setPaginaActual((p) => p - 1)}
              >
                Anterior
              </button>

              <span>
                Página {paginaActual} de {totalPaginas}
              </span>

              <button
                disabled={paginaActual === totalPaginas}
                onClick={() => setPaginaActual((p) => p + 1)}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Catalogo;
