import React from 'react'

function Table({resumen}) {

  function eliminar(index){
        SetResumen((prev)=> prev.filter((valor, i)=> i !== index ))
    }


  return (
    <div>


      {resumen.map((saludo, index)=>(
          <Saludo

            key={index}
            Nombre={saludo.nombre}
            Empresa={saludo.empresa}
            Correo={saludo.correo}
            eliminar={()=>eliminar(index)}

          />
        ))}
    </div>
  )
}

export default Table
