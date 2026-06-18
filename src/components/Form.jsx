import React, {useState} from 'react'


function Form() {

    const [nombre, SetNombre] = useState("")
    const [empresa, SetEmpresa] = useState("")
    const [correo, SetCorreo] = useState("")
    const [resumen, SetResumen] = useState([])

    function agregar(e){
        e.preventDefault()
        if(nombre.trim() === "") return
        if(empresa.trim() === "") return
        if(correo.trim() === "") return

        SetResumen((prev)=>[...prev, {nombre, empresa, correo}])

        SetNombre("")
        SetCorreo("")
        SetEmpresa("")
    }

    return (
        <div className='MAIN'>

            <form className='INPUTS' onSubmit={agregar}>
                <input placeholder='Escribe tu nombre' type="text" value={nombre} onChange={(e)=> SetNombre(e.target.value)} />
                <input placeholder='Escribe el nombre de la empresa' type="text" value={empresa} onChange={(e)=> SetEmpresa(e.target.value)} />
                <input placeholder='Escribe el correo' type="email" value={correo} onChange={(e)=> SetCorreo(e.target.value)}/>
                <button>✔</button>
            </form>

        </div>
    )
}

export default Form
