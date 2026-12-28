import Image from 'next/image'
import Link from 'next/link'
import { ESQUEMA_INICIO } from '@/lib/esquema'
import { metadatos, SERVICIOS, T, WHATSAPP } from '@/lib/web'
import Esquema from './componentes/Esquema'
import { Banda, Filas, Flecha, Parrafos, Sec, Titulo } from './componentes/Piezas'
import { PantallaBuena, PantallaBusqueda, PantallaCatalogo, PantallaDescuidada, PantallaSinDatos } from './componentes/Telefono'

export const metadata = metadatos('/')

const fondos = ['#FFC83D', '#fff', '#C9CFCB', '#A51D3F', '#161B18', '#1F4D3A']

export default function Inicio() {
  const p = T['/']
  const [problema, servicios, diferencia, proyectos, trabajo, sobre, final] = p.secs
  const b = problema.b!
  return (
    <>
      <section className="hist" aria-label="Presentación">
        {/* En escritorio va superpuesto a la escena; en móvil es un bloque normal que se lee antes de llegar al teléfono */}
        <div className="heroe" style={{ '--f': fondos[0] } as React.CSSProperties}>
          <div className="txt" style={{ color: '#1F4D3A' }}>
            <p className="etiq">{p.etiqueta}</p><h1>{p.h1}</h1><Parrafos p={p.intro} clase="" />
            <div className="botones"><Link className="boton" href="/contacto">{p.cta}</Link><Link className="boton linea" href="/servicios">{p.cta2}</Link></div>
          </div>
        </div>
        <div className="esc">
          {fondos.map((f, i) => <div className="fondo" key={f} style={{ background: f, opacity: i ? 0 : 1 }} />)}
          <div className="txt"><h2>{problema.h}</h2><Parrafos p={problema.p} clase="" /></div>
          {b.map((x, i) => <div className="txt" key={x.t} style={i ? { color: '#fff' } : undefined}><h3 className="esc-t">{x.t}</h3><Parrafos p={x.p} clase="" /></div>)}
          <div className="txt" style={{ color: '#fff' }}><p className="grande">{problema.cierre}</p></div>
          <div className="tel3 entra" aria-hidden="true">
            <div className="tel" id="tel"><div className="pan"><i className="isla" /><PantallaCatalogo clase="cat0" /><PantallaBusqueda /><PantallaSinDatos /><PantallaDescuidada /><PantallaBuena /></div></div>
            <div className="glo g1">Hola, ¿tienes hueco el jueves?</div><div className="glo g2">Sí, a las cinco. Te apunto.</div>
          </div>
          <p className="baja" aria-hidden="true"><svg width="20" height="26" viewBox="0 0 14 18" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M7 1v15M1 10l6 6 6-6" /></svg></p>
        </div>
      </section>

      <Sec>
        <div className="ancho dosc" style={{ marginBottom: 'clamp(40px,5vw,70px)' }}><Titulo>{servicios.h}</Titulo><div><Parrafos p={servicios.p} /></div></div>
        {servicios.b!.map((x, i) => {
          const s = SERVICIOS[i]
          return <Link className="ruta" key={s.slug} href={`/servicios/${s.slug}`} aria-label={`${x.cta}: ${x.t}`} style={{ '--c': s.fondo, '--t': s.tinta } as React.CSSProperties}><b>{x.t}</b><span>{x.p[0]}<br /><u style={{ display: 'inline-block', marginTop: 10, fontWeight: 700, textUnderlineOffset: 5 }}>{x.cta}</u></span><Flecha /></Link>
        })}
      </Sec>

      <Sec fondo="#FFC83D">
        <div className="ancho">
          <div className="dosc"><Titulo>{diferencia.h}</Titulo><div><Parrafos p={diferencia.p} /></div></div>
          <div className="tres">{diferencia.b!.map((x) => <div key={x.t}><h3>{x.t}</h3><Parrafos p={x.p} /></div>)}</div>
        </div>
      </Sec>

      <Sec><div className="ancho dosc"><Titulo>{proyectos.h}</Titulo><div><Parrafos p={proyectos.p} /></div></div></Sec>
      <section className="proy" data-ink="#fff" data-bg="#330508">
        {proyectos.b!.map((x, i) => (
          <Link key={x.t} href={`/portafolio#${i ? 'horofincas' : 'glow-up-studio'}`} style={{ background: i ? '#1D4E89' : '#330508' }}>
            <Image src={i ? '/img/programa.jpg' : '/img/tarjetas.jpg'} {...(i ? { width: 1556, height: 518 } : { width: 1500, height: 595 })} sizes="(max-width:760px) 90vw, 45vw" alt={i ? 'Panel de HoroFincas con avisos y tareas de ejemplo' : 'Diseño de las tarjetas de Glow Up Studio'} />
            <h3>{x.t}</h3><Parrafos p={x.p} /><b>{x.cta}</b>
          </Link>
        ))}
      </section>

      <Sec>
        <div className="ancho"><Titulo>{trabajo.h}</Titulo><Filas bloques={trabajo.b!} numeros /><div className="botones"><Link className="boton" href="/proceso">{trabajo.cta}</Link></div></div>
      </Sec>

      <section className="yo" data-ink="#fff" data-bg="#5B3E23">
        <div className="t"><Titulo tinta="#fff">{sobre.h}</Titulo><Parrafos p={sobre.p} /><div className="botones"><Link className="boton claro" href="/sobre-mi">{sobre.cta}</Link></div></div>
        <figure><Image className="foto" src="/img/lorena.jpg" width={1254} height={1254} sizes="(max-width:760px) 100vw, 50vw" alt="Lorena Bonilla, con el pelo rizado, gafas y jersey negro" /></figure>
      </section>

      <Banda s={{ ...final, cta: undefined }} href="/contacto"><a className="boton" href={WHATSAPP}>{final.cta}</a><Link className="boton linea" href="/contacto">{final.cta2}</Link></Banda>
      <Esquema datos={ESQUEMA_INICIO} />
    </>
  )
}
