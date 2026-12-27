import { CORREO, metadatos, T, WHATSAPP } from '@/lib/web'
import Formulario from '../componentes/Formulario'
import { Parrafos, Titulo } from '../componentes/Piezas'

export const metadata = metadatos('/contacto')

export default function Contacto() {
  const p = T['/contacto']
  const [ayuda, directo] = p.secs
  return (
    <section className="con" data-ink="#1F4D3A" data-bg="#FFC83D">
      <div className="ancho par">
        <div>
          <h1 className="m">{p.h1}</h1><div style={{ marginTop: 26 }}><Parrafos p={p.intro} /></div>
          <div style={{ marginTop: 'clamp(50px,6vw,90px)' }}><h2 style={{ fontSize: 'clamp(26px,2.6vw,40px)', color: '#1F4D3A', marginBottom: 14 }}>{directo.h}</h2><Parrafos p={directo.p} />
            <div className="botones"><a className="boton" href={WHATSAPP}>WhatsApp</a><a href={`mailto:${CORREO}`} style={{ fontWeight: 700 }}>{CORREO}</a></div>
            <p style={{ marginTop: 20 }}>Córdoba, España.</p></div>
        </div>
        <div><Titulo>{ayuda.h}</Titulo><div style={{ marginTop: 16 }}><Parrafos p={ayuda.p} /></div><Formulario opciones={p.opciones!} boton={ayuda.cta!} ok={p.ok!} /></div>
      </div>
    </section>
  )
}
