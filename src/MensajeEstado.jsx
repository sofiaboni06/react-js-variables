function MensajeEstado() {
    const estados = [
        { id: 1, nombre: "Usuario 1", activo: true },
        { id: 2, nombre: "Usuario 2", activo: false },
        { id: 3, nombre: "Usuario 3", activo: true }
    ];

    
    const mensajeEstadoAC = (activo) => {
        return activo 
            ? <span style={{ color: "green" }}>Activo</span> 
            : <span style={{ color: "red" }}>Inactivo</span>;
    };

    return (
        <div>
            <h2>Punto 3 - Condicional con ternario</h2>

            {
                estados.map((item) => (
                    <div key={item.id} style={{
                        border: "1px solid black",
                        margin: "10px",
                        padding: "10px"
                    }}>
                        <p>Nombre: {item.nombre}</p>
                        <p>Estado: {mensajeEstadoAC(item.activo)}</p>
                    </div>
                ))
            }

        </div>
    )
}

export default MensajeEstado;

