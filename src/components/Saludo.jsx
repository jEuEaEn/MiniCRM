import React from 'react'

function Saludo({Nombre, Empresa, Correo, eliminar}) {
  return (
    <div className='Salud0'>
      <span>Nombre: {Nombre}</span>
      <span>Empresa: {Empresa}</span>
      <span>Correo: {Correo}</span>
      <button onClick={eliminar}>Eliminar</button>
    </div>
  )
}

export default Saludo
