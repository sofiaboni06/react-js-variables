function Notificaciones() {
  let mostrarNotificaciones = true;
  const notificaciones = [
    "Tienes un mensaje nuevo",
    "Tu pedido fue enviado",
    "Actualización disponible"
  ];
  const validarMostrar = () => {
    return mostrarNotificaciones && notificaciones.length > 0;
  };

  return (
    <div>
      <h2>Punto 9 - Notificaciones</h2>

      {
        validarMostrar() ? (

          <div>
            {
              notificaciones.map((n, index) => (
                <p key={index}>
                  {n}
                </p>
              ))
            }
          </div>

        ) : (
          <p>No hay notificaciones</p>
        )
      }

    </div>
  );
}

export default Notificaciones;
