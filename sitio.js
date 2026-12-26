// Idioma: manda el ancla de la URL (#en, #experiencia-en…), luego la última elección y luego el navegador.
{
  const bloques = [...document.querySelectorAll('.idioma')]
  const mostrar = (idioma) => {
    for (const b of bloques) b.hidden = b.id !== idioma
    document.documentElement.lang = idioma
  }
  const desdeAncla = () => {
    let destino = null
    try { destino = document.getElementById(decodeURIComponent(location.hash.slice(1))) } catch {}
    return { destino, idioma: destino?.closest('.idioma')?.id }
  }
  const guardado = () => { try { return localStorage.getItem('idioma') } catch { return null } }

  const seguirAncla = () => {
    const { destino, idioma } = desdeAncla()
    if (!idioma) return false
    mostrar(idioma)
    destino.scrollIntoView()
    return true
  }
  if (!seguirAncla()) {
    const g = guardado()
    mostrar(g === 'es' || g === 'en' ? g : (navigator.language || 'es').startsWith('es') ? 'es' : 'en')
  }
  addEventListener('hashchange', seguirAncla)

  // Al cambiar de idioma se conserva la sección que se estaba leyendo.
  for (const a of document.querySelectorAll('.cambio')) {
    a.addEventListener('click', (e) => {
      e.preventDefault()
      const idioma = a.getAttribute('href').slice(1)
      try { localStorage.setItem('idioma', idioma) } catch {}
      history.replaceState(null, '', '#' + idioma)
      mostrar(idioma)
      scrollTo(0, 0)
      document.querySelector(`#${idioma} .cambio`).focus({ preventScroll: true })
    })
  }

  // Formulario de cotización. El borrador se comparte entre idiomas y dura lo que dura la pestaña.
  const formularios = [...document.querySelectorAll('.cotizar')]
  const campos = ['nombre', 'correo', 'empresa', 'mensaje']
  const casillas = (f) => [...f.querySelectorAll('[name=servicio]')]
  const aplicar = (f, d) => {
    for (const n of campos) f.elements[n].value = d[n] || ''
    casillas(f).forEach((x, k) => { x.checked = !!d.servicios?.[k] })
  }
  const guardar = (d) => { try { d ? sessionStorage.setItem('cotizacion', JSON.stringify(d)) : sessionStorage.removeItem('cotizacion') } catch {} }
  try { const d = JSON.parse(sessionStorage.getItem('cotizacion')); if (d) formularios.forEach((f) => aplicar(f, d)) } catch {}

  for (const f of formularios) {
    const estado = f.querySelector('.estado')
    const respaldo = f.querySelector('.respaldo')
    const boton = f.querySelector('button')
    const t = f.dataset

    f.addEventListener('input', () => {
      const d = { servicios: casillas(f).map((x) => x.checked) }
      for (const n of campos) d[n] = f.elements[n].value
      guardar(d)
      formularios.forEach((o) => o !== f && aplicar(o, d))
      estado.textContent = ''
      respaldo.hidden = true
    })

    f.addEventListener('submit', async (e) => {
      e.preventDefault()
      if (f.elements.botcheck.checked || boton.disabled) return
      const v = Object.fromEntries(campos.map((n) => [n, f.elements[n].value.trim()]))
      const servicios = casillas(f).filter((x) => x.checked).map((x) => x.value).join(', ')

      const porCorreo = (texto) => {
        const cuerpo = [servicios, v.mensaje, [v.nombre, v.empresa].filter(Boolean).join(', '), v.correo].filter(Boolean).join('\n\n')
        respaldo.href = `mailto:${t.correo}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(cuerpo)}`
        respaldo.hidden = false
        estado.textContent = texto
      }
      if (!t.clave) return porCorreo(t.pendiente)

      boton.disabled = true
      respaldo.hidden = true
      estado.textContent = t.enviando
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: t.clave, subject: `${t.asunto}: ${v.nombre}`, name: v.nombre, email: v.correo, empresa: v.empresa, servicios, message: v.mensaje }),
          signal: AbortSignal.timeout(15000),
        })
        if (!r.ok) throw new Error(r.status)
        guardar(null)
        formularios.forEach((o) => o.reset())
        estado.textContent = t.enviado
      } catch {
        porCorreo(t.fallo)
      } finally {
        boton.disabled = false
      }
    })
  }
}
