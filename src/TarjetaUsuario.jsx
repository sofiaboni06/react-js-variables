function TarjetaUsuario ({ id, nombre, edad, activo, puedeVerDetalle }) {
    const nombreMostrado = nombre && nombre.trim() !== ""
    ? nombre
    : "sin nombre";
    const estadoMostrado = activo ? "activo" : "Inactivo";

    return(
        <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <h3>Tarjeta Usuarios</h3>
            <p>ID: {id}</p>
            <p>Nombre: {nombreMostrado}</p>
            <p>Edad: {edad}</p>
            <p>Estado: {estadoMostrado}</p>

            {puedeVerDetalle && <button>Ver detalle</button>}

        </div>
    );

}

export default TarjetaUsuario;