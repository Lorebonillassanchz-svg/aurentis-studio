import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { esquemaServicio } from '@/lib/esquema'
import { fotoGlow, metadatos, SERVICIOS, T } from '@/lib/web'
import Esquema from '../../componentes/Esquema'
import Mesa from '../../componentes/Mesa'
import { Banda, DosColumnas, Dudas, Filas, Parrafos, Sec, Titulo } from '../../componentes/Piezas'
import QuitaCosas from '../../componentes/QuitaCosas'
import TamanoLogo from '../../componentes/TamanoLogo'
import { PantallaBuena, PantallaCatalogo, PantallaRedes, Telefono } from '../../componentes/Telefono'

type Props = { params: Promise<{ servicio: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICIOS.map((s) => ({ servicio: s.slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadatos(`/servicios/${(await params).servicio}`)
}

const figuras: Record<string, React.ReactNode> = {
  'gestion-redes-sociales': <Telefono><PantallaRedes /></Telefono>,
  'diseno-logos-identidad-visual': <Image className="gira" src="/img/logo-glow.jpg" width={900} height={700} priority sizes="(max-width:760px) 90vw, 42vw" alt="Logo de Glow Up Studio en dorado sobre granate" style={{ width: 'min(100%,600px)', height: 'auto' }} />,
  'catalogos-digitales': <Telefono fuera={<><div className="glo c1">¿Cuánto cuesta?</div><div className="glo c2">Aquí lo tienes todo</div><div className="glo c3">Quiero el de 45 €</div></>}><PantallaCatalogo clase="baja2" /></Telefono>,
  'diseno-web': <Telefono><PantallaBuena /></Telefono>,
}

export default async function Servicio({ params }: Props) {
  const { servicio } = await params
  const i = SERVICIOS.findIndex((s) => s.slug === servicio)
  if (i < 0) notFound()
  const s = SERVICIOS[i], p = T[`/servicios/${servicio}`], blanco = s.tinta === '#fff'
  const contacto = `/contacto?servicio=${s.slug}`
  const otros = [SERVICIOS[(i + 1) % 5], SERVICIOS[(i + 2) % 5]]
  const boton = <Link className={`boton${blanco ? ' claro' : ''}`} href={contacto}>{p.cta}</Link>
  const [precio, ...antes] = [...p.secs].reverse()
  antes.reverse()

  return (
    <>
      {servicio === 'digitalizacion-negocios' ? (
        <Sec fondo={s.fondo} tinta={s.tinta} className="sec hf"><div className="ancho" style={{ paddingTop: 50 }}><div className="dosc" style={{ color: '#fff' }}><h1 className="m" style={{ color: '#fff' }}>{p.h1}</h1><div><Parrafos p={p.intro} /><div className="botones">{boton}</div></div></div><Mesa /></div></Sec>
      ) : (
        <section className="por" data-ink={s.tinta} data-bg={s.fondo} style={{ background: s.fondo, color: s.tinta }}><div><h1 className="m">{p.h1}</h1><Parrafos p={p.intro} clase="p" />{boton}</div><div className="fig">{figuras[servicio]}</div></section>
      )}

      {antes.map((x) => {
        if (x.b) return <Sec key={x.h}><div className="ancho"><Titulo>{x.h}</Titulo><Filas bloques={x.b} numeros={!x.b[0].p.length} /></div></Sec>
        if (x.h.startsWith('No es lo mismo')) return <DosColumnas key={x.h} s={x} fondo="#FFC83D"><TamanoLogo /></DosColumnas>
        if (x.h.startsWith('Una web bonita')) return <DosColumnas key={x.h} s={x} fondo="#A51D3F" tinta="#fff"><QuitaCosas /></DosColumnas>
        if (x.h.startsWith('No se trata')) return <DosColumnas key={x.h} s={x} fondo="#FFC83D" />
        if (x.h.startsWith('Un catálogo adaptado')) return <DosColumnas key={x.h} s={x} fondo="#330508" tinta="#fff" />
        if (x.h === '¿Cómo trabajaremos?') return <DosColumnas key={x.h} s={x} fondo="#FFC83D" />
        return <DosColumnas key={x.h} s={x} listaPrimero={x.h === '¿Qué incluye el diseño web?'} />
      })}

      {servicio === 'diseno-logos-identidad-visual' && (
        <Sec fondo="#330508" tinta="#fff"><div className="des" tabIndex={0} role="group" aria-label="Identidad visual de Glow Up Studio">
          {([['tarjetas', 'Tarjetas de visita'], ['monograma', 'Iniciales GU en un círculo'], ['rotulo', 'Rótulo en la pared'], ['fachada', 'Letrero en la fachada']] as const).map(([f, a]) => <figure key={f}><Image {...fotoGlow(f)} sizes="80vw" alt={`${a} de Glow Up Studio`} /></figure>)}
        </div><p className="ancho nota" style={{ marginTop: 16 }}>Glow Up Studio. Las tarjetas, el rótulo y la fachada son simulaciones del diseño.</p></Sec>
      )}

      <Banda s={precio} href={contacto} fondo={servicio === 'catalogos-digitales' ? '#1F4D3A' : s.fondo} tinta="#fff" />
      {p.faq.length > 0 && <Dudas faq={p.faq} />}
      <Sec><nav className="ancho" aria-label="Otros servicios" style={{ paddingTop: 0 }}><div className="vias" style={{ margin: 0 }}>{otros.map((o) => <Link key={o.slug} href={`/servicios/${o.slug}`}>{o.nombre}</Link>)}<Link href="/portafolio">Proyectos</Link><Link href="/proceso">Proceso</Link></div></nav></Sec>
      <Esquema datos={esquemaServicio(s.slug, s.nombre)} />
    </>
  )
}
