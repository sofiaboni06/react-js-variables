function Saludo() {
    const anioActual = new Date().getFullYear();
    const persona = [
        {id : 1, nombre: "Viviana", ciudad: "Buenos Aires"},
        {id : 2, nombre: "Andres", ciudad: "Mexico"},
        {id : 3, nombre: "Sofía", ciudad: "Rosario"}
    ];

    const construirMensaje = (nombre, ciudad, anio) => {
        return `Hola, soy ${nombre} de ${ciudad} y estamos en ${anio}.`;
    };

    return (
        <div>
            <h2>
                Punto 1 - Lista de personas:
            </h2>
            {
                persona.map(persona => (
                    <p key={persona.id}>
                        {construirMensaje(persona.nombre, persona.ciudad, anioActual)}

                    </p>
                ))
            }
        </div>
    );
}

export default Saludo;