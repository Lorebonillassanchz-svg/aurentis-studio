// Pantallas dibujadas del móvil. "Peluquería Rosa" es un negocio inventado para el ejemplo.
const servicios = [['Corte', '18 €'], ['Corte y peinado', '28 €'], ['Color', '35 €'], ['Mechas', '55 €'], ['Barba', '12 €']]
const cercanas = [['R', 'Peluquería Rosa', '200 metros', '#8b958f'], ['N', 'Salón Nuria', '350 metros', '#3d6fb4'], ['C', 'Corte y Color', '600 metros', '#c0632b'], ['M', 'Peinados Mari', '800 metros', '#6b4a8f'], ['T', 'Tijeras', '1 kilómetro', '#28776a']]

export const PantallaCatalogo = ({ clase }: { clase: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <div className="sa"><img src="/img/catalogo.jpg" alt="" className={clase} /></div>
)
export const PantallaBusqueda = () => (
  <div className="sb"><div className="caja"><span id="bus">peluquería cerca</span><i /></div>
    {cercanas.map(([l, n, d, c]) => <div className="res" key={n}><em style={{ background: c }}>{l}</em><div><b>{n}</b><span>A {d}</span></div></div>)}
  </div>
)
export const PantallaSinDatos = () => (
  <div className="sc"><div className="per"><em /><b>Peluquería Rosa</b></div>
    <div className="mal"><span>Precios</span>Pregunta por privado</div><div className="mal"><span>Horario</span>Sin datos</div><div className="mal"><span>Teléfono</span>Sin datos</div>
    <div className="vac">{Array.from({ length: 9 }, (_, i) => <u key={i} />)}</div>
  </div>
)
const revuelto = ['#d8c9a8', '#7a8b99', '#e9b6c4', '#4a4a4a', '#c5d86d', '#dadedb', '#b0563f', '#dadedb', '#8fb7d9', '#e8e0d0', '#6b5b7b', '#dadedb']
export const PantallaDescuidada = () => (
  <div className="sm"><div className="per"><em /><b>Peluquería Rosa</b></div><p className="ult" style={{ margin: 0 }}>Última publicación hace 9 meses</p>
    <div className="cua">{revuelto.map((c, i) => <div key={i} style={{ background: c }} />)}</div>
  </div>
)
export const PantallaBuena = () => (
  <div className="sd"><div className="top"><b>Peluquería Rosa</b><br /><span>Abierto hasta las 20:00</span></div>
    <ul>{servicios.map(([n, p]) => <li key={n}>{n}<b style={{ fontSize: 'inherit' }}>{p}</b></li>)}</ul><div className="ped">Pedir cita</div>
  </div>
)
const mosaico = [['#E2476B', '#fff', 'Corte 18\u00a0€'], ['#FFC83D', '#14211A', 'El sábado abrimos'], ['#1F4D3A', '#fff', 'Antes y después'], ['#fff', '#A51D3F', 'Hola, soy Rosa'], ['#330508', '#fff', 'Mechas 55\u00a0€'], ['#BCD9F5', '#14211A', 'Nuevo horario'], ['#FFB3A0', '#14211A', 'Queda un hueco hoy'], ['#A51D3F', '#fff', 'Cuida tu pelo en verano'], ['#BFE3C7', '#14211A', 'Gracias por venir']]
export const PantallaRedes = () => (
  <div className="sr"><div className="per"><em /><b>Peluquería Rosa</b></div>
    <div className="cua">{mosaico.map(([b, c, t]) => <div key={t}><p style={{ background: b, color: c }}>{t}</p></div>)}</div>
  </div>
)
export function Telefono({ children, fuera, gira = true }: { children: React.ReactNode; fuera?: React.ReactNode; gira?: boolean }) {
  return <div className="mov" aria-hidden="true"><div className={`tel${gira ? ' gira' : ''}`}><div className="pan"><i className="isla" />{children}</div></div>{fuera}</div>
}
