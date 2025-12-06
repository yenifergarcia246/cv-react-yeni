import React, { useState } from 'react'

export default function FormularioTecnologia({ onAgregar }){
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const valor = input.trim()
    if(!valor) return
    onAgregar(valor)
    setInput('')
  }

  return (
    <form onSubmit={handleSubmit} style={{marginTop:12}}>
      <div className="form-row">
        <input className="input" placeholder="Agregar tecnología (ej: TypeScript)" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn" type="submit">Agregar</button>
      </div>
    </form>
  )
}
