// Genera index.html a partir de contenido.mjs. Sin dependencias.
import { writeFileSync } from 'node:fs'
import * as c from './contenido.mjs'

const esc = (s) => String(s).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x])
const { sitio, perfil, textos } = c
const MESES = [
  ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
]

const desde = Math.min(...c.formacion.map((f) => f.inicio))
const hasta = new Date().getFullYear() + 1
const pos = (anio) => (((anio - desde) / (hasta - desde)) * 100).toFixed(2)
const decimal = (ym, extra = 0) => { const [a, m] = ym.split('-').map(Number); return a + (m - 1 + extra) / 12 }

const logo = `<svg class="logo" viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect width="64" height="64" rx="14"/><path d="M8 18l11 28 11-28 11 13 14-15"/><rect x="33" y="34" width="7" height="15.5" rx="2"/><rect x="51.5" y="27" width="7" height="22.5" rx="2"/></svg>`

function pagina(i) {
  const t = (x) => esc(Array.isArray(x) ? x[i] : x)
  const L = i ? 'en' : 'es'
  const id = (n) => `${n}-${L}`
  const mes = (ym) => { const [a, m] = ym.split('-').map(Number); return `${MESES[i][m - 1]} ${a}` }
  const rango = (e) => `${mes(e.inicio)} – ${e.fin ? mes(e.fin) : t(textos.actualidad)}`

  const barras = [
    ...c.formacion.map((f) => ({ a: f.inicio, b: Math.min(f.fin + 1, hasta), tipo: 'estudio', titulo: t(f.titulo), sub: `${t(f.lugar)}, ${f.inicio}–${f.fin}`, href: id('formacion') })),
    ...c.experiencia.map((e) => ({ a: decimal(e.inicio), b: e.fin ? decimal(e.fin, 1) : hasta, tipo: e.fin ? 'trabajo' : 'trabajo sigue', titulo: t(e.puesto), sub: `${t(e.empresa)}, ${rango(e)}`, href: id(e.id) })),
  ].sort((x, y) => x.a - y.a)

  const fila = (b, k) => {
    const dentro = b.a - desde < (hasta - desde) / 4
    const x = pos(b.a), w = (pos(b.b) - x).toFixed(2)
    return `<li style="--k:${k}"><a class="${b.tipo}${dentro ? ' dentro' : ''}" href="#${b.href}" style="--x:${x}%;--w:${w}%"><span><b>${b.titulo}</b><small>${b.sub}</small></span><i></i></a></li>`
  }
  const anios = Array.from({ length: hasta - desde }, (_, k) => desde + k)
  const trayectoria = `<section class="ruta banda" aria-labelledby="${id('ruta')}">
<h2 id="${id('ruta')}">${t(textos.trayectoria)}</h2>
<ol style="--n:${anios.length}">
${barras.map(fila).join('\n')}
<li style="--k:${barras.length}"><a class="certs" href="#${id('certificaciones')}" style="--x:${pos(Math.min(...c.certificaciones.map((x) => x.anio)))}%"><span><b>${t(textos.certificaciones)}</b></span>${c.certificaciones.map((x) => `${x.renovada ? `<u style="--x:${pos(x.anio + 0.5)}%;--w:${(pos(x.renovada + 0.5) - pos(x.anio + 0.5)).toFixed(2)}%"></u><em class="renovada" style="--x:${pos(x.renovada + 0.5)}%">${t(textos.renovadaCorta)}</em><small class="movil">${esc(x.corto)}: ${t(textos.renovada).toLowerCase()} ${x.renovada}</small>` : ''}<em style="--x:${pos(x.anio + 0.5)}%">${esc(x.corto)}</em>`).join('')}</a></li>
</ol>
<div class="anios" aria-hidden="true">${anios.map((a) => `<span>${a}</span>`).join('')}</div>
</section>`

  const proyecto = (p) => `<article class="proyecto">
<a class="captura" href="${esc(p.demo)}" tabindex="-1" aria-hidden="true"><img src="${p.imagen}" width="${p.ancho}" height="${p.alto}" alt="${t(p.alt)}"${i ? ' loading="lazy"' : ''}></a>
<div><h3>${esc(p.nombre)}</h3><p class="resumen">${t(p.resumen)}</p><p>${t(p.texto)}</p>
<ul>${p.puntos.map((x) => `<li>${t(x)}</li>`).join('')}</ul>
<p class="tec">${t(textos.hechoCon)} ${esc(p.tecnologia)}</p>
<p class="acciones"><a class="boton" href="${esc(p.demo)}" aria-label="${t(textos.demo)}: ${esc(p.nombre)}">${t(textos.demo)}</a><a class="enlace" href="${esc(p.codigo)}" aria-label="${t(textos.codigo)}: ${esc(p.nombre)}">${t(textos.codigo)}</a></p></div>
</article>`

  const correo = sitio.correo ? `<a class="enlace" href="mailto:${esc(sitio.correo)}">${esc(sitio.correo)}</a>` : ''
  const menu = ['proyectos', 'experiencia', 'habilidades', 'formacion', 'contacto']

  return `<div class="idioma" id="${L}" lang="${L}"${i ? ' hidden' : ''}>
<a class="saltar" href="#${id('proyectos')}">${t(textos.saltar)}</a>
<header class="portada banda"><div class="luces" aria-hidden="true"><i></i><i></i><i></i></div>
<nav><a class="marca" href="#${L}">${logo}${esc(perfil.nombre)}</a><div class="menu">${menu.map((m) => `<a href="#${id(m)}">${t(textos[m])}</a>`).join('')}</div><a class="cambio" href="#${i ? 'es' : 'en'}" lang="${i ? 'es' : 'en'}">${i ? 'Español' : 'English'}</a></nav>
<div class="intro"><div><p class="rol">${t(perfil.rol)}</p><h1>${t(perfil.titular).split(/(?<=\.) /).map((x) => `<span>${x}</span>`).join(' ')}</h1></div>
<div><p>${t(perfil.frase)}</p><p class="destacado">${t(perfil.destacado)}</p><p>${t(perfil.respaldo)}</p><p>${t(perfil.web)}</p><p class="acciones"><a class="boton" href="#${id('contacto')}">${t(textos.cotizar)}</a><a class="enlace" href="#${id('proyectos')}">${t(textos.verProyectos)}</a><a class="enlace" href="${sitio.linkedin}">LinkedIn</a></p></div></div>
</header>
<main>
${trayectoria}
<section class="banda tono" id="${id('proyectos')}"><h2>${t(textos.proyectos)}</h2><p class="nota">${t(textos.notaDemos)}</p>
${c.proyectos.map(proyecto).join('\n')}</section>
<section class="banda" id="${id('experiencia')}"><h2>${t(textos.experiencia)}</h2>
${c.experiencia.map((e) => `<article class="puesto" id="${id(e.id)}"><div><h3>${t(e.puesto)}</h3><p>${t(e.empresa)}</p>${e.sector ? `<p>${t(e.sector)}</p>` : ''}<p class="fecha">${rango(e)}</p></div><ul>${e.logros.map((l) => `<li>${t(l)}</li>`).join('')}</ul></article>`).join('\n')}</section>
<section class="banda tono" id="${id('habilidades')}"><h2>${t(textos.habilidades)}</h2><dl class="habilidades">
${c.habilidades.map(([g, xs]) => `<div><dt>${t(g)}</dt><dd><ul>${xs.map((x) => `<li>${t(x)}</li>`).join('')}</ul></dd></div>`).join('\n')}</dl></section>
<section class="banda" id="${id('formacion')}"><h2>${t(textos.formacion)}</h2><div class="titulos">${c.formacion.map((f) => `<article><p class="anio">${f.inicio}–${f.fin}</p><h3>${t(f.titulo)}</h3><p>${t(f.lugar)}</p></article>`).join('')}</div>
<h3 class="sub" id="${id('certificaciones')}">${t(textos.certificaciones)}</h3>
<ul class="certificados">${c.certificaciones.map((x) => `<li${x.renovada ? ' class="principal"' : ''}><p class="anio">${x.anio}</p><div><h4>${t(x.nombre).replace(/\(.+\)$/, '<span class="codigo">$&</span>')}</h4><p>${esc(x.emisor)}</p></div>${x.renovada ? `<p class="sello">${t(textos.renovada)} ${x.renovada}</p>` : ''}</li>`).join('')}</ul>
<h3 class="sub">${t(textos.idiomas)}</h3>
<ul class="idiomas">${c.idiomas.map(([n, v, k]) => `<li><b>${t(n)}</b><span>${t(v)}</span><i aria-hidden="true" style="--v:${k}"></i></li>`).join('')}</ul>
</section>
<section class="contacto banda" id="${id('contacto')}"><div class="luces" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="invita"><h2>${t(textos.tituloContacto)}</h2><p>${t(textos.textoContacto)}</p></div>
<form class="cotizar" data-clave="${esc(sitio.claveFormulario)}" data-correo="${esc(sitio.correo)}" data-asunto="${t(textos.asunto)}" data-enviando="${t(textos.enviando)}" data-enviado="${t(textos.enviado)}" data-pendiente="${t(textos.pendiente)}" data-fallo="${t(textos.fallo)}">
<fieldset><legend>${t(textos.queNecesitas)} <small>${t(textos.elige)}</small></legend><div class="servicios">${c.servicios.map(([n, d], k) => `<label><input type="checkbox" name="servicio" id="${id('servicio' + k)}" value="${t(n)}"><span><b>${t(n)}</b>${t(d)}</span></label>`).join('')}</div></fieldset>
<div class="campos">
<div class="datos">${[['nombre', 'text', 'name', ' required'], ['correo', 'email', 'email', ' required'], ['empresa', 'text', 'organization', '']].map(([n, tipo, auto, req]) => `<label for="${id(n)}">${t(textos[n])}<input id="${id(n)}" name="${n}" type="${tipo}" autocomplete="${auto}" maxlength="120"${req}></label>`).join('')}</div>
<label for="${id('mensaje')}">${t(textos.mensaje)}<small id="${id('ayuda')}">${t(textos.ayudaMensaje)}</small><textarea id="${id('mensaje')}" name="mensaje" rows="6" maxlength="1500" required aria-describedby="${id('ayuda')}"></textarea></label>
</div>
<input class="trampa" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">
<div class="acciones"><button class="boton" type="submit">${t(textos.enviar)}</button><small>${t(textos.privacidad)}</small></div>
<p class="estado" role="status"></p><a class="enlace respaldo" hidden>${t(textos.abrirCorreo)}</a>
</form>
</section>
</main>
<footer class="pie"><a class="marca" href="#${L}">${logo}<span>${esc(perfil.nombre)}</span></a>${correo}<a class="enlace" href="${sitio.linkedin}">LinkedIn</a><a class="enlace" href="${sitio.github}">GitHub</a></footer></div>`
}

const persona = {
  '@context': 'https://schema.org', '@type': 'Person', name: perfil.nombre, jobTitle: 'Business Intelligence and Data Analyst', url: sitio.url,
  sameAs: [sitio.linkedin, sitio.github],
  knowsAbout: c.habilidades.slice(0, 3).flatMap(([, xs]) => xs.map((x) => (Array.isArray(x) ? x[1] : x))),
}
const titulo = `${perfil.nombre}, BI y soluciones web con IA`

writeFileSync('index.html', `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<title>${esc(titulo)}</title>
<meta name="claude:search" content="Portafolio personal en español e inglés de una analista de BI y datos. Muestra su trayectoria como línea de tiempo, dos dashboards con demo y código, experiencia, habilidades, formación y un formulario para pedir cotización. Portada clara con luces amarillas y celestes en movimiento suave. También: CV web, portfolio, landing personal.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(textos.descripcion[0])}">
<link rel="canonical" href="${sitio.url}">
<meta property="og:type" content="profile"><meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(textos.descripcion[0])}"><meta property="og:url" content="${sitio.url}"><meta property="og:image" content="${sitio.url}img/compartir.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="img/icono.svg">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Sora:wght@400..700&display=swap">
<link rel="stylesheet" href="estilos.css">
<script type="application/ld+json">${JSON.stringify(persona).replace(/</g, '\\u003c')}</script>
</head><body>
${pagina(0)}
${pagina(1)}
<script src="sitio.js"></script>
</body></html>
`)
console.log('Listo: index.html')
