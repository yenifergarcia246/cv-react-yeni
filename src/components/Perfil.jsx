import React from 'react'

export default function Perfil({ resumen }){
  return (
    <div className="section">
      <h3>Perfil</h3>
      <div className="profile-text">
        {resumen}
      </div>
    </div>
  )
}
