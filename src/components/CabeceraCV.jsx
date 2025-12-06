import React from 'react'

export default function CabeceraCV({ nombre, titulo, contacto }){
  const { ciudad, email, telefono } = contacto || {}
  return (
    <div style={{display:'flex',gap:16,alignItems:'center',width:'100%'}}>
      <div className="avatar">{(nombre || 'Y').split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
      <div style={{flex:1}}>
        <h2 className="title">{nombre}</h2>
        <p className="subtitle">{titulo} • {ciudad}</p>
        <p style={{margin:4,fontSize:13,opacity:0.9}}>{email} • {telefono}</p>
      </div>
    </div>
  )
}
