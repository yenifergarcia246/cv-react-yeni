import React from 'react'

export default function Educacion({ estudios }){
  return (
    <div>
      {estudios.map((e, i) => (
        <div className="edu-item" key={i}>
          <div style={{fontWeight:700}}>{e.titulo}</div>
          <div style={{fontSize:13,color:'#7a3a4f'}}>{e.institucion} • {e.año}</div>
        </div>
      ))}
    </div>
  )
}
