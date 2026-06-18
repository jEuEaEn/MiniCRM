import {React, useState} from 'react'
import { Link,Routes,Route, } from 'react-router-dom'
import ListaClientes from './components/ListaClientes.jsx'
import DetallesCliente from './components/DetallesCliente.jsx'
import CrearCliente from './components/CrearCliente.jsx'

function App() {
   const [clientes, setClientes] = useState([
    {
      id: 1,
      nombre: "Juan Perez",
      edad: 20,
      correo: "juan@gmail.com",
      telefono: "3001234567",
      ciudad: "Barranquilla",
      profesion: "Programador",
      descripcion: "Estudiante de desarrollo web"
    }
  ]);

  return (
    <div>

      <nav>
        <Link to="/">Clientes</Link>
        {" | "}
        <Link to="/crear">Crear Cliente</Link>
      </nav>

      <Routes>

        <Route
          path="/"
          element={<ListaClientes clientes={clientes} />}
        />

        <Route
          path="/cliente/:id"
          element={<DetallesCliente clientes={clientes} />}
        />

        <Route
          path="/crear"
          element={
            <CrearCliente
              clientes={clientes}
              setClientes={setClientes}
            />
          }
        />

      </Routes>

    </div>
  );
}

export default App
