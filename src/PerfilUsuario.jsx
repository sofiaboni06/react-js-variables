function PerfilUsuario({nombre, edad, ciudad}) {
      const ciudadMostrada = ciudad && ciudad.trim() !== "" 
    ? ciudad 
    : "Ciudad no registrada";
    return(
        <div style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
        }}>
            <p>Nombre: {nombre}</p>
            <p>Edad: {edad}</p>
            <p>Ciudad: {ciudadMostrada}</p>
        </div>
    )
}
export default PerfilUsuario