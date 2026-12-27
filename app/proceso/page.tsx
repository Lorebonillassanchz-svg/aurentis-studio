import { metadatos, T } from '@/lib/web'
import { Banda, DosColumnas, Parrafos, Sec, Titulo } from '../componentes/Piezas'

export const metadata = metadatos('/proceso')

const colores = [['#FFC83D', '#1F4D3A'], ['#fff', '#1F4D3A'], ['#A51D3F', '#fff'], ['#1D4E89', '#fff'], ['#1F4D3A', '#fff']]

export default function Proceso() {
  const p = T['/proceso']
  const [pasos, necesito, fuera] = p.secs
  return (
    <>
      <Sec><div className="ancho dosc" style={{ paddingTop: 60, alignItems: 'end' }}><h1 className="m verde">{p.h1}</h1><div><Parrafos p={p.intro} /></div></div><div className="ancho" style={{ marginTop: 'clamp(60px,8vw,120px)' }}><Titulo>{pasos.h}</Titulo></div></Sec>
      <div className="pasos">
        {pasos.b!.map((b, i) => <section key={b.t} data-bg={colores[i][0]} data-ink={colores[i][1]} style={{ background: colores[i][0], color: colores[i][1] }}><div><i aria-hidden="true">{i + 1}</i><span><h3 className="esc-t">{b.t}</h3><Parrafos p={b.p} clase="" /></span></div></section>)}
      </div>
      <DosColumnas s={necesito} />
      <Banda s={fuera} href="/contacto" />
    </>
  )
}
