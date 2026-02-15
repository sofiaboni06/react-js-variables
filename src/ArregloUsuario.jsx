
import TarjetaUsuario from "./TarjetaUsuario";
function ArregloUsuario() {

    const usuarios = [
        {id: 1,nombre: "Santiago", edad: 25, activo: true},
        {id: 2,nombre: "Astrid", edad: 30, activo: false},
        {id: 3,nombre: "Pedro", edad: 22, activo: true},
        {id: 4,nombre: "Lucía", edad: 28, activo: false}
    ];
    const PuedeVerDetalle = (usuario) => {
        return usuario.activo && usuario.edad >= 18
    }
    return(
        <div>
            <h2>Punto 10 - Detalles de usuarios</h2>
            {
                usuarios.map((usuario) => (
                    <TarjetaUsuario
                    key={usuario.id}
                    {...usuario}
                    puedeVerDetalle={PuedeVerDetalle(usuario)}
                    />
                ))
            }
        </div>
    );
}

export default ArregloUsuario;