// Pantallas dibujadas del móvil. "Peluquería Rosa" es un negocio inventado para el ejemplo.
const servicios = [['Corte', '18 €'], ['Corte y peinado', '28 €'], ['Color', '35 €'], ['Mechas', '55 €'], ['Barba', '12 €']]
const cercanas = [['R', 'Peluquería Rosa', '200 metros', '#8b958f'], ['N', 'Salón Nuria', '350 metros', '#3d6fb4'], ['C', 'Corte y Color', '600 metros', '#c0632b'], ['M', 'Peinados Mari', '800 metros', '#6b4a8f'], ['T', 'Tijeras', '1 kilómetro', '#28776a']]

// Fotos libres de Unsplash en una sola imagen de 4 x 4 (public/img/peluqueria.webp)
export const Foto = ({ n, estilo }: { n: number; estilo?: React.CSSProperties }) => (
  <i className="fo" style={{ backgroundPosition: `${(n % 4) * 100 / 3}% ${Math.floor(n / 4) * 100 / 3}%`, ...estilo }} />
)
export const LogoRosa = () => (
  <em className="lrosa"><svg viewBox="0 0 48 48" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="16.500" cy="34" r="4.600" /><circle cx="31.500" cy="34" r="4.600" /><path d="M18.800 30 30.500 9.500M29.200 30 17.500 9.500" /><circle cx="24" cy="21" r="1" fill="#fff" /></svg></em>
)

export const PantallaCatalogo = ({ clase }: { clase: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <div className="sa"><img src="/img/catalogo.jpg" alt="" className={clase} /></div>
)
export const PantallaBusqueda = () => (
  <div className="sb"><div className="caja"><span id="bus">peluquería cerca</span><i /></div>
    {cercanas.map(([l, n, d, c], i) => <div className="res" key={n}>{i ? <em style={{ background: c }}>{l}</em> : <LogoRosa />}<div><b>{n}</b><span>A {d}</span></div></div>)}
  </div>
)
export const PantallaSinDatos = () => (
  <div className="sc"><div className="per"><LogoRosa /><b>Peluquería Rosa</b></div>
    <div className="mal"><span>Precios</span>Pregunta por privado</div><div className="mal"><span>Horario</span>Sin datos</div><div className="mal"><span>Teléfono</span>Sin datos</div>
    <div className="vac">{[0, 5, 2, 7, 3, 4, 6, 11, 10].map((n) => <Foto key={n} n={n} />)}</div>
  </div>
)
// Perfil descuidado: fotos repetidas, borrosas y cada una con un color distinto
const revuelto: [number, string?][] = [[9, 'saturate(1.8)'], [1], [13], [6, 'blur(3px)'], [4, 'hue-rotate(60deg) saturate(1.6)'], [6], [14, 'brightness(.55)'], [0, 'sepia(.9)'], [1, 'brightness(1.25) contrast(.7)'], [12], [3, 'blur(2px) brightness(.7)'], [9, 'hue-rotate(170deg)']]
export const PantallaDescuidada = () => (
  <div className="sm"><div className="per"><LogoRosa /><b>Peluquería Rosa</b></div><p className="ult" style={{ margin: 0 }}>Última publicación hace 9 meses</p>
    <div className="cua">{revuelto.map(([n, filter], i) => <div key={i}><Foto n={n} estilo={{ filter }} /></div>)}</div>
  </div>
)
export const PantallaBuena = () => (
  <div className="sd"><div className="top"><b>Peluquería Rosa</b><br /><span>Abierto hasta las 20:00</span></div>
    <ul>{servicios.map(([n, p]) => <li key={n}>{n}<b style={{ fontSize: 'inherit' }}>{p}</b></li>)}</ul><div className="ped">Pedir cita</div>
  </div>
)
const mosaico = [['#E2476B', '#fff', 'Corte 18\u00a0€'], ['#FFC83D', '#14211A', 'El sábado abrimos'], ['#1F4D3A', '#fff', 'Antes y después'], ['#fff', '#A51D3F', 'Hola, soy Rosa'], ['#330508', '#fff', 'Mechas 55\u00a0€'], ['#BCD9F5', '#14211A', 'Nuevo horario'], ['#FFB3A0', '#14211A', 'Queda un hueco hoy'], ['#A51D3F', '#fff', 'Cuida tu pelo en verano'], ['#BFE3C7', '#14211A', 'Gracias por venir']]
export const PantallaRedes = () => (
  <div className="sr"><div className="per"><LogoRosa /><b>Peluquería Rosa</b></div>
    <div className="cua">{mosaico.map(([b, c, t]) => <div key={t}><p style={{ background: b, color: c }}>{t}</p></div>)}</div>
  </div>
)
export function Telefono({ children, fuera, gira = true }: { children: React.ReactNode; fuera?: React.ReactNode; gira?: boolean }) {
  return <div className="mov" aria-hidden="true"><div className={`tel${gira ? ' gira' : ''}`}><div className="pan"><i className="isla" />{children}</div></div>{fuera}</div>
}
