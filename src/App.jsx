import './App.css'
import Edad from './Edad';
import MensajeEstado from './MensajeEstado';
import ProductosInp from './ProductosInp';
import Saludo from './Saludo'
import ProductosStock from './ProductosStock';
import UsuarioSaludo from './UsuarioSaludo';
import PerfilUsuario from './PerfilUsuario';
import VariablesRol from './VariablesRol';
import Notificaciones from './Notificaciones';
import ArregloUsuario from './ArregloUsuario';

function App() {

  const personas = [
    { id: 1, nombre: "Juan", ciudad: "Bogotá" },
    { id: 2, nombre: "Ana", ciudad: "Medellín" },
    { id: 3, nombre: "Carlos", ciudad: "Cali" }
  ];
  const usuario = [
    {id:1 , mensaje: "hola", nombre: "Dueño"},
    {id:2 ,mensaje: "bienvenido", nombre: "usuario"},
    {id:3 , mensaje: "saludos", nombre: "admin"}
  ]
  const perfiles = [
    { id: 1, nombre: "Juan", edad: 20, ciudad: "Bogotá" },
    { id: 2, nombre: "Ana", edad: 25, ciudad: "" },
    { id: 3, nombre: "Carlos", edad: 30, ciudad: undefined },
    { id: 4, nombre: "Luisa", edad: 22, ciudad: "Cali" }
  ];

  return (
    <div>
      <Saludo personas={personas} />
      <Edad />
      <MensajeEstado />
      <ProductosInp />
      <ProductosStock />
      <h2>Punto 6 - Lista de usuarios:</h2>
      {
        usuario.map((user) => (
          <UsuarioSaludo
          key={user.id}
          mensaje={user.mensaje}
          nombre={user.nombre}
          />
        ))
      }
      <h3 style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px"
      }}>Punto 7 - Perfil de usuario</h3>
      {
        perfiles.map((persona) => (
          <PerfilUsuario
            key={persona.id}
            nombre={persona.nombre}
            edad={persona.edad}
            ciudad={persona.ciudad}
          />
        ))
      }
      <VariablesRol />
      <Notificaciones />
      <ArregloUsuario />

    </div>
  )
}

export default App

