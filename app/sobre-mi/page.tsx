import Image from 'next/image'
import { ESQUEMA_LORENA } from '@/lib/esquema'
import { metadatos, T } from '@/lib/web'
import Esquema from '../componentes/Esquema'
import { Banda, DosColumnas, Filas, Parrafos, Sec, Titulo } from '../componentes/Piezas'

export const metadata = metadatos('/sobre-mi')

export default function SobreMi() {
  const p = T['/sobre-mi']
  const [porque, entiendo, donde] = p.secs
  return (
    <>
      <section className="yo" data-ink="#fff" data-bg="#5B3E23">
        <div className="t" style={{ paddingTop: 130 }}><h1 className="m">{p.h1}</h1><Parrafos p={p.intro} /></div>
        <figure><Image className="foto" src="/img/lorena.jpg" width={1254} height={1254} priority sizes="(max-width:760px) 100vw, 50vw" alt="Lorena Bonilla, con el pelo rizado, gafas y jersey negro" /></figure>
      </section>
      <DosColumnas s={porque} />
      <Sec><div className="ancho"><Titulo>{entiendo.h}</Titulo><Filas bloques={entiendo.b!} /></div></Sec>
      <Banda s={donde} href="/contacto" />
      <Esquema datos={ESQUEMA_LORENA} />
    </>
  )
}
