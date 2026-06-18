import React, { useState } from "react";

function CrearCliente({ clientes, setClientes }) {

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [profesion, setProfesion] = useState("");
  const [descripcion, setDescripcion] = useState("");

  function agregarCliente(e) {

    e.preventDefault();

    if (
      !nombre ||
      !edad ||
      !correo ||
      !telefono ||
      !ciudad ||
      !profesion ||
      !descripcion
    ) {
      alert("Completa todos los campos");
      return;
    }

    const nuevoCliente = {
      id: clientes.length + 1,
      nombre,
      edad,
      correo,
      telefono,
      ciudad,
      profesion,
      descripcion
    };

    setClientes((prev) => [...prev, nuevoCliente]);

    setNombre("");
    setEdad("");
    setCorreo("");
    setTelefono("");
    setCiudad("");
    setProfesion("");
    setDescripcion("");
  }

  return (
    <div>

      <h1>Crear Cliente</h1>

      <form onSubmit={agregarCliente}>

        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />

        <input
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <input
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <input
          placeholder="Ciudad"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
        />

        <input
          placeholder="Profesión"
          value={profesion}
          onChange={(e) => setProfesion(e.target.value)}
        />

        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <button>Guardar Cliente</button>

      </form>

    </div>
  );
}

export default CrearCliente;