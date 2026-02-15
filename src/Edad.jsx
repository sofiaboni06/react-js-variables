function Edad() {

  const anioActual = new Date().getFullYear();

  const calcularEdad = (anioNacimiento) => {
    return anioActual - anioNacimiento;
  };

  const anios = [2000, 1995, 2010];

  return (
    <div>
      <h2>Punto 2 - Cálculo de edades</h2>

      {
        anios.map((anio, index) => (
          <p key={index}>
            Nacido en {anio} → Edad aproximada: {calcularEdad(anio)} años
          </p>
        ))
      }

    </div>
  );
}

export default Edad;
