import React, { useState } from 'react'
import cvData from './cvData'
import CabeceraCV from './components/CabeceraCV'
import Perfil from './components/Perfil'
import Experiencia from './components/Experiencia'
import Educacion from './components/Educacion'
import StackTecnologias from './components/StackTecnologias'
import ToggleHabilidades from './components/ToggleHabilidades'
import FormularioTecnologia from './components/FormularioTecnologia'

export default function App(){
  // Estado principal para tecnologías (inicial desde cvData)
  const [tecnologias, setTecnologias] = useState(cvData.tecnologias)
  const [mostrarHabilidades, setMostrarHabilidades] = useState(true)

  const agregarTecnologia = (tech) => {
    // evitar duplicados simples
    if(!tech) return
    if(tecnologias.includes(tech)) return
    setTecnologias(prev => [...prev, tech])
  }

  return (
    <div className="app-center">
      <div className="card" role="main">
        <div className="header">
          <CabeceraCV nombre={cvData.nombre} titulo={cvData.titulo} contacto={{ciudad:'Bogotá', email:'yenifer@example.com', telefono:'+57 300 0000000'}} />
        </div>

        <Perfil resumen={cvData.descripcion} />

        <div className="section">
          <h3>Experiencia</h3>
          <Experiencia experiencias={cvData.experiencias} />
        </div>

        <div className="section">
          <h3>Educación</h3>
          <Educacion estudios={cvData.educacion} />
        </div>

        <div className="section">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h3>Stack de Tecnologías</h3>
            <div className="controls">
              <ToggleHabilidades mostrar={mostrarHabilidades} setMostrar={setMostrarHabilidades} />
            </div>
          </div>

          {mostrarHabilidades && (
            <>
              <StackTecnologias tecnologias={tecnologias} />
              <FormularioTecnologia onAgregar={agregarTecnologia} />
            </>
          )}
        </div>

      </div>
    </div>
  )
}
