function UsuarioSaludo({ mensaje, nombre }) {

    return (
        <div style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
        }}>
            <h3>{mensaje}, {nombre}</h3>

            <p>
                {nombre === "admin" 
                    ? "Acceso total" 
                    : "Usuario normal"}
            </p>
        </div>
    )
}

export default UsuarioSaludo;
