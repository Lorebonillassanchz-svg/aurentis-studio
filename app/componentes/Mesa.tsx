import Image from 'next/image'

const notas = [['1%', '-22%', '#FFE07A', -9, 'Fuga en el 3.º B'], ['27%', '-34%', '#FFB3A0', 6, 'Llamar al seguro'], ['53%', '-20%', '#BFE3C7', -4, '¿Quién tiene la llave?'], ['77%', '-36%', '#BCD9F5', 10, 'Ascensor parado']] as const

/** Notas sueltas que se meten en el programa al bajar. */
export default function Mesa() {
  return (
    <>
      <div className="mesa"><div className="corte"><Image src="/img/programa.jpg" width={1400} height={466} priority sizes="95vw" alt="Panel de HoroFincas con avisos y tareas de ejemplo" /></div>
        {notas.map(([left, top, background, r, t], i) => <div className="pap" key={t} style={{ '--x': left, '--y': top, '--i': i, background } as React.CSSProperties} data-r={r}>{t}</div>)}
      </div>
      <p className="nota" style={{ marginTop: 18, color: '#fff' }}>Proyecto HoroFincas. Las notas y los datos de la pantalla son de ejemplo.</p>
    </>
  )
}
