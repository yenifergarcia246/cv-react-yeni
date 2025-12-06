import React from 'react'

export default function ToggleHabilidades({ mostrar, setMostrar }){
  return (
    <button className="btn" onClick={() => setMostrar(prev => !prev)}>
      {mostrar ? 'Ocultar habilidades' : 'Mostrar habilidades'}
    </button>
  )
}
