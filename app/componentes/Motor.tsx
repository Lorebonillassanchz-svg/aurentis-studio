'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import Logo from './Logo'

const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const suave = (t: number) => t * t * (3 - 2 * t)
const mez = (a: number, b: number, t: number) => a + (b - a) * t

// Posición del móvil en cada escena: giroX, giroY, giroZ, caída (%), escala
const pose = [[7, -24, 5, 0, 1], [0, 0, 0, 0, 1], [3, 15, -3, 0, 0.98], [4, -13, 2, 0, 1], [28, 8, 17, 34, 0.9], [0, 0, 0, 0, 1]]
// En móvil el teléfono caído se queda entero dentro de la pantalla
const poseMovil = pose.map((p, i) => (i === 4 ? [24, 8, 14, 0, 0.9] : p))
const tintas = ['#1F4D3A', '#1F4D3A', '#14211A', '#fff', '#fff', '#fff']
const frase = 'peluquería cerca'

/** Todas las animaciones al hacer scroll. No pinta nada salvo el telón entre páginas. */
export default function Motor() {
  const ruta = usePathname()
  const primera = useRef(true)
  const telon = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const $ = <E extends HTMLElement = HTMLElement>(q: string) => document.querySelector<E>(q)
    const $$ = <E extends Element = HTMLElement>(q: string) => [...document.querySelectorAll<E>(q)]
    const calma = matchMedia('(prefers-reduced-motion:reduce)')
    const movil = matchMedia('(max-width:760px)'), tableta = matchMedia('(max-width:1000px)'), tumbado = matchMedia('(min-width:761px) and (max-height:560px)')

    if (!primera.current && !calma.matches && telon.current) {
      telon.current.classList.remove('va')
      void telon.current.offsetWidth
      telon.current.classList.add('va')
    }
    primera.current = false

    const cab = $('#cab')!
    const hist = $('.hist'), heroe = $('.heroe'), esc = $('.esc'), tel3 = $('.tel3')
    const tx = $$('.txt'), fo = $$('.fondo'), glo = $$('.esc .glo')
    const tel = $('#tel'), cat = $('.cat0'), bus = $('#bus'), baja = $('.baja')
    const pan = ['.esc .sb', '.esc .sc', '.esc .sm', '.esc .sd'].map((q) => $(q))
    const tiras = $$('.tira'), pap = $$('.pap'), mesa = $('.mesa'), filas = $$('.linea-fila')
    const fotos = $$('.foto'), giras = $$('.gira'), cuad = $$('.sr .cua p'), baja2 = $('.baja2')
    const pasos = $$('.pasos section'), gran = $('#gran'), pz = $$<SVGPathElement>('#gran path'), secs = $$('[data-ink]')
    const inicio = performance.now()
    let antes = scrollY, ver = 0, vivo = false, cuadro = 0

    const paso = (e: Element) => { const r = e.getBoundingClientRect(); return lim((innerHeight - r.top) / (innerHeight + r.height)) }

    // Solo en móvil: hueco libre bajo el texto de cada escena, y con él el tamaño y la altura del teléfono
    // Si no cabe con un tamaño digno, la escena va por turnos: primero el texto y luego el teléfono grande
    type Sitio = { y: number; z: number; turnos: boolean }
    let encaje: Sitio[] = [], suelo = 0
    const turno = (n: number, d: number) => (encaje[n]?.turnos ? (calma.matches ? +(d > 0.05) : suave(lim((d + 0.1) / 0.24))) : 0)
    const sitio = (n: number, d: number) => { const e = encaje[n]; return e.turnos ? { z: e.z, y: mez(suelo, e.y, turno(n, d)) } : e }
    function medir() {
      // Un paso más alto que la pantalla se queda fijo por abajo, para poder leerlo entero
      pasos.forEach((e) => { e.style.top = `${Math.min(0, innerHeight - e.offsetHeight)}px` })
      encaje = []
      if (!hist || !movil.matches) { if (tel3) tel3.style.transform = ''; return }
      const alto = parseFloat(getComputedStyle(esc!, '::before').height) - 24, base = tel3!.offsetHeight
      const colocar = (techo: number) => { const z = Math.min(1, ((alto - techo) / base) * 0.96); return { z, y: techo + (alto - techo - base * z) / 2 } }
      suelo = esc!.offsetHeight + 40
      encaje = tx.map((e, n) => {
        const junto = colocar(n ? e.offsetTop + e.offsetHeight + 24 : 84), turnos = junto.z * base < 235
        const lugar = turnos ? colocar(84) : junto
        return { ...lugar, y: n ? lugar.y : Math.min(lugar.y, 116), turnos }
      })
      hist.classList.toggle('largo', encaje.some((e) => e.turnos))
      tx[0].style.cssText = 'color:#1F4D3A'
    }

    function escena(s: number) {
      const i = Math.min(4, Math.floor(s)), f = s - i, chico = encaje.length > 0
      const q = calma.matches ? Math.round(f) : suave(lim(chico ? (f - 0.24) / 0.6 : (f - 0.32) / 0.36)), k = i + q
      const poses = chico || tumbado.matches ? poseMovil : pose
      tx.forEach((e, n) => {
        if (chico && !n) return
        const o = lim(1.1 - Math.abs(k - n) * 2.2) * (1 - turno(n, s - n)), y = calma.matches ? 0 : (n - k) * 90
        e.style.opacity = String(o); e.style.visibility = o ? 'visible' : 'hidden'
        e.style.transform = chico ? `translateY(${y * 0.4}px)` : `translateY(calc(-50% + ${y}px))`
      })
      fo.forEach((e, n) => { if (n) e.style.opacity = String(lim(k - n + 1)) })
      const a = poses[i], b = poses[i + 1], m = calma.matches ? [0, 0, 0, 0, 1] : a.map((v, j) => mez(v, b[j], q))
      tel!.style.transform = `translateY(${m[3]}%) rotateX(${m[0]}deg) rotateY(${m[1]}deg) rotateZ(${m[2]}deg) scale(${m[4]})`
      tel!.style.opacity = String(1 - 0.35 * lim(1 - Math.abs(k - 4)))
      let z = 1
      if (chico) {
        // Si va a crecer espera a que se vaya el texto; si va a encoger, deja sitio antes de que llegue
        const d = sitio(i, f), h = sitio(i + 1, f - 1), t = lim(h.z > d.z && !encaje[i + 1].turnos ? (q - 0.2) / 0.8 : q / 0.8)
        z = mez(d.z, h.z, t)
        tel3!.style.transform = `translateY(${mez(d.y, h.y, t)}px) scale(${z})`
      }
      pan[0]!.style.transform = `translateY(${100 - 100 * lim(k)}%)`
      pan[1]!.style.transform = `translateX(${100 - 100 * lim(k - 1)}%)`
      pan[2]!.style.transform = `translateX(${100 - 100 * lim(k - 2)}%)`
      pan[3]!.style.transform = `translateY(${100 - 100 * lim(k - 4)}%)`
      cat!.style.transform = `translateY(${-lim(s * 2) * 8}%)`
      bus!.textContent = frase.slice(0, Math.max(3, Math.round(lim((s - 0.42) / 0.45) * frase.length)))
      glo.forEach((e, n) => {
        const g = lim((k - 4.35 - n * 0.3) * 2.9) * (encaje[5]?.turnos ? turno(5, s - 5) : 1)
        e.style.opacity = String(g); e.style.transform = calma.matches ? `scale(${1 / z})` : `translateY(${(1 - g) * 50}px) scale(${(0.8 + 0.2 * g) / z})`
      })
      baja!.style.opacity = String(lim(1 - s * 4))
      return tintas[Math.round(k)]
    }

    function resto(color: string) {
      if (!calma.matches) {
        const s = scrollY / innerHeight
        tiras.forEach((e) => { const falta = e.scrollWidth - innerWidth; let p = paso(e)
          // En móvil y tableta el recorrido se hace con la fila entera a la vista: así se ven completas la primera y la última
          if (tableta.matches) { const a = e.offsetHeight / (innerHeight + e.offsetHeight) + 0.05; p = lim((p - a) / Math.max(0.1, 1 - 2 * a)) }
          e.style.transform = `translateX(${Number(e.dataset.x) < 0 ? -p * falta : -(1 - p) * falta}px)` })
        if (mesa) {
          const r = mesa.getBoundingClientRect(), m = movil.matches, j = suave(lim((innerHeight * (m ? 0.72 : 0.6) - r.top) / (innerHeight * (m ? 0.34 : 0.5))))
          pap.forEach((e) => {
            const c = r.width * 0.5 - e.offsetLeft - e.offsetWidth / 2
            e.style.transform = `translate(${c * j * 0.72}px,${j * (m ? r.height * 0.3 - e.offsetTop : r.height * 0.62)}px) rotate(${Number(e.dataset.r) * (1 + j)}deg) scale(${1 - 0.65 * j})`
            e.style.opacity = String(lim((1 - j) * 3))
          })
        }
        filas.forEach((e) => e.style.setProperty('--l', String(lim((innerHeight - e.getBoundingClientRect().top) / (innerHeight * 0.4)))))
        fotos.forEach((e) => { const p = paso(e.parentElement!); e.style.transform = tableta.matches ? `scale(${1.1 - 0.1 * lim(p * 2.4)})` : `translateY(${(p - 0.5) * 10}%)` })
        giras.forEach((e) => { e.style.transform = `perspective(1500px) rotateX(${6 - s * 8}deg) rotateY(${-16 + s * 30}deg) rotateZ(${3 - s * 5}deg)` })
        if (baja2) baja2.style.transform = `translateY(${-lim(s) * Math.max(0, baja2.offsetHeight - baja2.parentElement!.offsetHeight)}px)`
        const reloj = (performance.now() - inicio - 300) / 650
        cuad.forEach((e, i) => { const c = lim(reloj * 1.6 - i * 0.35); e.style.setProperty('--o', String(c)); e.style.setProperty('--y', `${(1 - c) * 40}%`) })
        if (gran && pz.length) {
          const r = gran.getBoundingClientRect(), g = 1 - suave(lim((innerHeight - r.top) / (r.height * 1.05)))
          pz[0].style.transform = `translate(${-70 * g}px,${10 * g}px)`; pz[1].style.transform = `translate(${60 * g}px,${-70 * g}px)`
        }
      }
      let bg = 'transparent'
      for (const e of secs) { const r = e.getBoundingClientRect(); if (r.top < 44 && r.bottom > 44) { color = e.dataset.ink!; bg = e.dataset.bg! } }
      if (hist && movil.matches) {
        // El menú solo va transparente mientras la escena está fija; antes y después lleva fondo y se esconde al bajar
        const r = esc!.getBoundingClientRect()
        if (r.top > 60) { color = '#1F4D3A'; bg = heroe!.style.getPropertyValue('--f') }
        else if (r.top < -1 && r.bottom > 44) { color = '#fff'; bg = '#1F4D3A' }
      }
      cab.style.color = color; cab.style.background = bg
      const y = scrollY
      if (bg === 'transparent' || y < 60) cab.classList.remove('fuera')
      else if (Math.abs(y - antes) > 4) cab.classList.toggle('fuera', y > antes)
      antes = y
    }

    const meta = () => {
      const r = hist!.getBoundingClientRect()
      const previo = encaje.length ? heroe!.offsetHeight : 0, fija = encaje.length ? esc!.offsetHeight : innerHeight
      return Math.min(encaje.length ? 5.35 : 5, lim((-r.top - previo) / (r.height - previo - fija)) * 5.35)
    }
    function tic() {
      let color = '#1F4D3A', sigue = false
      if (hist) {
        const m = meta()
        ver = calma.matches ? m : ver + (m - ver) * 0.16
        if (Math.abs(m - ver) < 0.001) ver = m
        color = escena(ver); sigue = ver !== m
      }
      resto(color)
      if (cuad.length && !calma.matches && performance.now() - inicio < 2600) sigue = true
      vivo = sigue
      if (vivo) cuadro = requestAnimationFrame(tic)
    }
    const mover = () => { if (!vivo) { vivo = true; cuadro = requestAnimationFrame(tic) } }
    const ajustar = () => { medir(); mover() }
    medir()
    if (hist) ver = meta()
    mover()
    document.fonts.ready.then(ajustar)
    addEventListener('scroll', mover, { passive: true }); addEventListener('resize', ajustar); addEventListener('load', ajustar); calma.addEventListener('change', mover)
    return () => {
      cancelAnimationFrame(cuadro)
      removeEventListener('scroll', mover); removeEventListener('resize', ajustar); removeEventListener('load', ajustar); calma.removeEventListener('change', mover)
    }
  }, [ruta])

  return <div className="telon" ref={telon} aria-hidden="true"><Logo /></div>
}
