import React from 'react'

export default function StackTecnologias({ tecnologias }){
  // función para asignar clase condicional
  const claseBadge = (tech) => {
    const t = tech.toLowerCase()
    if(t.includes('react')) return 'badge badge-react'
    if(t.includes('javascript') || t === 'js') return 'badge badge-js'
    if(t === 'css') return 'badge badge-css'
    if(t === 'html') return 'badge badge-html'
    return 'badge badge-default'
  }

  return (
    <div style={{marginTop:10}}>
      <div className="stack" role="list">
        {tecnologias.map((t, i) => (
          <div role="listitem" key={i} className={claseBadge(t)}>{t}</div>
        ))}
      </div>
    </div>
  )
}
