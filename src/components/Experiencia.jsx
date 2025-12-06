import React from 'react'

export default function Experiencia({ experiencias }){
  // Renderiza la lista usando map (se requieren al menos 10 en cvData)
  return (
    <div>
      {experiencias.map((exp, idx) => (
        <div className="experience-item" key={idx}>
          <div className="experience-left">
            <div className="exp-role">{exp.puesto} <span style={{fontWeight:400,fontSize:13,marginLeft:8}}>• {exp.año}</span></div>
            <div className="exp-company">{exp.empresa}</div>
            <div style={{marginTop:6,fontSize:13,opacity:0.9}}>{exp.descripcion}</div>
          </div>
          <div style={{fontSize:12,opacity:0.6}}>{/* espacio para futuro */}</div>
        </div>
      ))}
    </div>
  )
}
