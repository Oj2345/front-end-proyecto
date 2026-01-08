import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const { login, register, error, clearError, user } = useAuth();

  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/catalogo");
    }
  }, [user, navigate]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    // Basic validation
    if (!email || !password) {
      setLocalError("Por favor completa todos los campos requeridos");
      return;
    }

    if (!validateEmail(email)) {
      setLocalError("Por favor ingresa un correo electrónico válido");
      return;
    }

    if (password.length < 6) {
      setLocalError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (isRegistering && !nombre) {
      setLocalError("El nombre es requerido para registrarse");
      return;
    }

    setLoading(true);

    try {
      if (isRegistering) {
        await register({ nombre, apellido, email, password, telefono, direccion });
      } else {
        await login(email, password);
      }
      navigate("/catalogo");
    } catch (err) {
      // Error already set in context
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    clearError();
    setLocalError("");
  };

  const displayError = localError || error;

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}</h2>

        {displayError && (
          <div className="error-message">
            {displayError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <>
              <input
                type="text"
                placeholder="Nombre *"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={loading}
              />

              <input
                type="text"
                placeholder="Apellido"
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
                disabled={loading}
              />
            </>
          )}

          <input
            type="email"
            placeholder="Correo *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Contraseña *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          {isRegistering && (
            <>
              <input
                type="tel"
                placeholder="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                disabled={loading}
              />

              <input
                type="text"
                placeholder="Dirección"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                disabled={loading}
              />
            </>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Cargando..." : (isRegistering ? "Registrarse" : "Ingresar")}
          </button>
        </form>

        <p className="toggle-mode">
          {isRegistering ? "¿Ya tienes cuenta? " : "¿No tienes cuenta? "}
          <span onClick={toggleMode}>
            {isRegistering ? "Inicia sesión" : "Regístrate"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
