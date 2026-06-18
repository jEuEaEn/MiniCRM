import React from "react";
import { useParams, Link } from "react-router-dom";

function DetallesCliente({ clientes }) {

  const { id } = useParams();

  const cliente = clientes.find(
    (c) => c.id === Number(id)
  );

  if (!cliente) {
    return <h2>Cliente no encontrado</h2>;
  }

  return (
    <div>

      <h1>Detalle del Cliente</h1>

      <p><strong>ID:</strong> {cliente.id}</p>

      <p><strong>Nombre:</strong> {cliente.nombre}</p>

      <p><strong>Edad:</strong> {cliente.edad}</p>

      <p><strong>Correo:</strong> {cliente.correo}</p>

      <p><strong>Teléfono:</strong> {cliente.telefono}</p>

      <p><strong>Ciudad:</strong> {cliente.ciudad}</p>

      <p><strong>Profesión:</strong> {cliente.profesion}</p>

      <p><strong>Descripción:</strong> {cliente.descripcion}</p>

      <Link to="/">
        Volver
      </Link>

    </div>
  );
}

export default DetallesCliente;