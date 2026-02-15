function VariablesRol() {
  let logueado = false;
  let rol = "admin"; 

  const obtenerMensaje = () => {
    return !logueado
      ? "Inicie sesión"
      : rol === "admin"
      ? "Panel Admin"
      : rol === "user"
      ? "Panel Usuario"
      : "Rol no válido";
  };

  const obtenerColor = () => {
    return !logueado
      ? "gray"
      : rol === "admin"
      ? "red"
      : "blue";
  };

  return (
    <div>
      <h2>Punto 8 - Control de acceso</h2>

      <p style={{ color: obtenerColor() }}>
        {obtenerMensaje()}
      </p>

    </div>
  );
}

export default VariablesRol;
