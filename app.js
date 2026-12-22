import * as C from './content.js'

/* ---------------- state ---------------- */
const root = document.getElementById('root')
const store = { lang: 'en', theme: 'light', filter: 'all', project: null, reel: false, reelIndex: 0, playing: true, menu: false, sent: false }

const t = (o) => (typeof o === 'string' ? o : o?.[store.lang] ?? o?.en ?? '')
const pad = (n, l = 2) => String(n).padStart(l, '0')
const q = (sel, el = document) => el.querySelector(sel)

/* ---------------- icons ---------------- */
const wordmark = (size = 20) => `
  <span class="wordmark">
    <svg class="wordmark__mark" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="14.5" r="7.5" fill="currentColor"/><rect x="4" y="24" width="24" height="1.6" fill="currentColor"/>
    </svg>
    <span class="wordmark__text">Half Light</span>
  </span>`

const iconSun = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>`
const iconMoon = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z"/></svg>`
const iconArrow = `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19 19 5M9 5h10v10"/></svg>`
const closeX = `<span class="btn-icon__x" aria-hidden="true"></span>`

/* ---------------- sections ---------------- */
function header() {
  return `
  <header class="site-header" id="site-header">
    <div class="site-header__inner">
      <a href="#top" class="brand" aria-label="Half Light">${wordmark()}</a>
      <nav class="nav" aria-label="${t(C.ui.menu)}">
        ${C.nav.map((i) => `<a href="#${i.id}">${t(i)}</a>`).join('')}
      </nav>
      <div class="controls">
        <button class="ctrl" data-act="lang" aria-label="${t(C.ui.lang)}" title="${t(C.ui.lang)}">${store.lang === 'en' ? 'ع' : 'EN'}</button>
        <button class="ctrl" data-act="theme" aria-label="${t(C.ui.theme)}" title="${t(C.ui.theme)}">${store.theme === 'dark' ? iconSun : iconMoon}</button>
        <a href="#contact" class="btn btn--accent header-cta">${t(C.contact.label)}</a>
        <button class="ctrl menu-btn" data-act="menu-open" aria-label="${t(C.ui.menu)}"><span class="menu-btn__lines" aria-hidden="true"></span></button>
      </div>
    </div>
  </header>`
}

function hero() {
  return `
  <section class="hero">
    <div class="shell">
      <div class="hero__top" data-reveal>
        <span class="eyebrow">${t(C.hero.eyebrow)}</span>
        <span class="eyebrow eyebrow--muted">${t(C.brand.places)}</span>
      </div>
      <h1 class="hero__title display">
        <span class="line"><span>${t(C.hero.lines[0])}</span></span>
        <span class="line"><span class="accent">${t(C.hero.lines[1])}</span></span>
      </h1>
      <div class="hero__frame">
        <div class="hero__media"><img src="/img/hero.jpg" alt="${t(C.reel.frames[0].caption)}" /></div>
        <div class="hero__frame-hud">
          <span class="hero__slug">${t(C.ui.reel)}</span>
          <span class="timecode" id="timecode" aria-hidden="true">00:00:00:00</span>
        </div>
        <button class="play" data-act="reel-open" aria-label="${t(C.ui.playReel)}">
          <span class="play__ring" aria-hidden="true"></span>
          <span class="play__tri" aria-hidden="true"></span>
          <span class="play__label">${t(C.ui.playReel)}</span>
        </button>
        <div class="hero__frame-foot">
          <span>${t(C.ui.reel)} · ${t(C.ui.reelRuntime)}</span>
          <span>${t(C.ui.reelNote)}</span>
        </div>
      </div>
      <div class="hero__bottom">
        <p class="hero__lede" data-reveal>${t(C.hero.lede)}</p>
        <div class="hero__meta" data-reveal>
          ${C.hero.meta.map((m) => `<div class="hero__meta-item"><span class="eyebrow">${t(m.label)}</span><span class="hero__meta-value">${t(m.value)}</span></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`
}

function marquee() {
  const words = C.marquee[store.lang]
  return `
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      ${[0, 1].map(() => `<div class="marquee__group">${words.map((w) => `<span class="marquee__item">${w}<span class="marquee__dot"></span></span>`).join('')}</div>`).join('')}
    </div>
  </div>`
}

function manifesto() {
  return `
  <section class="section manifesto">
    <div class="shell manifesto__grid">
      <div class="manifesto__aside" data-reveal>
        <span class="section-index">${C.manifesto.index}</span>
        <span class="eyebrow">${t(C.manifesto.label)}</span>
      </div>
      <div class="manifesto__body">
        <h2 class="display h2" data-reveal>${t(C.manifesto.title)}</h2>
        <p class="lede" data-reveal>${t(C.manifesto.body)}</p>
        <div class="stats" data-reveal>
          ${C.manifesto.stats.map((s) => `<div class="stat"><span class="stat__value display">${s.value}</span><span class="stat__label">${t(s.label)}</span></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`
}

function sectionHead(index, label, title) {
  return `
  <div class="section-head">
    <div class="section-head__left" data-reveal><span class="section-index">${index}</span><span class="eyebrow">${label}</span></div>
    <h2 class="display h2 section-head__title" data-reveal>${title}</h2>
  </div>`
}

function cardHTML(p, i) {
  const wide = i % 4 === 0 || i % 4 === 3
  return `
  <article class="card ${wide ? 'card--wide' : ''}" data-reveal style="--d:${(i % 3) * 90}ms">
    <button class="card__hit" data-act="project" data-id="${p.id}" aria-label="${t(p.title)} — ${t(C.ui.viewProject)}">
      <span class="card__media"><img src="${p.image}" alt="${t(p.title)}" loading="lazy" /><span class="card__open">${iconArrow}</span></span>
      <span class="card__body">
        <span class="card__meta"><span>${t(p.format)}</span><span>${p.year}</span></span>
        <span class="card__title display">${t(p.title)}</span>
        <span class="card__client">${t(p.client)}</span>
      </span>
    </button>
  </article>`
}

function workGrid() {
  const shown = store.filter === 'all' ? C.projects : C.projects.filter((p) => p.category === store.filter)
  return shown.map(cardHTML).join('')
}

function workSection() {
  return `
  <section class="section work" id="work">
    <div class="shell">
      ${sectionHead(C.work.index, t(C.work.label), t(C.work.title))}
      <div class="filters" data-reveal>
        ${C.work.filters.map((f) => `<button class="chip ${store.filter === f.id ? 'is-active' : ''}" data-act="filter" data-id="${f.id}" aria-pressed="${store.filter === f.id}">${t(f)}</button>`).join('')}
      </div>
      <div class="work-grid" id="work-grid">${workGrid()}</div>
    </div>
  </section>`
}

function services() {
  return `
  <section class="section services" id="services">
    <div class="shell">
      ${sectionHead(C.services.index, t(C.services.label), t(C.services.title))}
      <div class="service-list">
        ${C.services.items.map((s) => `
          <article class="service" data-reveal>
            <span class="service__no">${s.no}</span>
            <div class="service__main"><h3 class="service__title display">${t(s.title)}</h3><p class="service__body">${t(s.body)}</p></div>
            <div class="service__thumb" aria-hidden="true"><img src="${s.image}" alt="" loading="lazy" /></div>
          </article>`).join('')}
      </div>
    </div>
  </section>`
}

function studio() {
  return `
  <section class="section studio" id="studio">
    <div class="shell">
      ${sectionHead(C.studio.index, t(C.studio.label), t(C.studio.title))}
      <div class="studio__grid">
        <div class="studio__copy">
          <p class="lede" data-reveal>${t(C.studio.body)}</p>
          <dl class="specs" data-reveal>
            ${C.studio.specs.map((r) => `<div class="spec"><dt>${t(r.label)}</dt><dd>${t(r.value)}</dd></div>`).join('')}
          </dl>
        </div>
        <div class="studio__visuals">
          <figure class="studio__figure studio__figure--a" data-reveal>
            <figcaption>${t(C.studio.captions[0])}</figcaption>
            <img src="/img/stage.jpg" alt="${t(C.studio.captions[0])}" loading="lazy" />
          </figure>
          <figure class="studio__figure studio__figure--b" data-reveal>
            <figcaption>${t(C.studio.captions[1])}</figcaption>
            <img src="/img/grading.jpg" alt="${t(C.studio.captions[1])}" loading="lazy" />
          </figure>
        </div>
      </div>
    </div>
  </section>`
}

function team() {
  return `
  <section class="section team" id="team">
    <div class="shell">
      ${sectionHead(C.team.index, t(C.team.label), t(C.team.title))}
      <div class="team-grid">
        ${C.team.people.map((p, i) => `
          <article class="person" data-reveal style="--d:${i * 80}ms">
            <div class="person__media"><img src="${p.image}" alt="${p.name}" loading="lazy" /></div>
            <h3 class="person__name display">${p.name}</h3>
            <span class="person__role">${t(p.role)}</span>
            <p class="person__bio">${t(p.bio)}</p>
          </article>`).join('')}
      </div>
    </div>
  </section>`
}

function clients() {
  return `
  <section class="section clients">
    <div class="shell">
      ${sectionHead(C.clients.index, t(C.clients.label), t(C.clients.title))}
      <ul class="client-grid">
        ${C.clients.items.map((item, i) => `<li class="client" data-reveal style="--d:${(i % 4) * 70}ms"><span class="client__no">${pad(i + 1)}</span><span class="client__name display">${t(item)}</span></li>`).join('')}
      </ul>
      <p class="clients__note" data-reveal>${t(C.clients.note)}</p>
    </div>
  </section>`
}

function contact() {
  const F = C.contact.fields
  return `
  <section class="section contact" id="contact">
    <div class="shell contact__grid">
      <div class="contact__left">
        <div class="section-head__left" data-reveal><span class="section-index">${C.contact.index}</span><span class="eyebrow">${t(C.contact.label)}</span></div>
        <h2 class="display h2" data-reveal>${t(C.contact.title)}</h2>
        <p class="lede" data-reveal>${t(C.contact.body)}</p>
        <div class="contact__details" data-reveal>
          <div><span class="eyebrow">${t(C.contact.address.label)}</span>${C.contact.address.lines.map((l) => `<span class="contact__line">${l}</span>`).join('')}</div>
          <div><span class="eyebrow">${t(C.contact.email.label)}</span><span class="contact__line">${C.contact.email.value}</span><span class="contact__tag">${t(C.contact.email.note)}</span></div>
          <div><span class="eyebrow">${t(C.contact.hours.label)}</span><span class="contact__line">${t(C.contact.hours.value)}</span></div>
        </div>
      </div>
      <div class="contact__right" data-reveal>
        <div class="form-note"><span class="dot" aria-hidden="true"></span>${t(C.ui.demoForm)}</div>
        <form class="form" id="brief-form">
          <div class="form__row">
            <label class="field"><span class="field__label">${t(F.name)}</span><input type="text" name="name" required autocomplete="name" /></label>
            <label class="field"><span class="field__label">${t(F.company)}</span><input type="text" name="company" autocomplete="organization" /></label>
          </div>
          <div class="form__row">
            <label class="field"><span class="field__label">${t(F.email)}</span><input type="email" name="email" required autocomplete="email" /></label>
            <label class="field"><span class="field__label">${t(F.type)}</span>
              <select name="type"><option value="" disabled selected>—</option>${C.contact.types.map((o) => `<option>${t(o)}</option>`).join('')}</select>
            </label>
          </div>
          <div class="form__row">
            <label class="field"><span class="field__label">${t(F.budget)}</span>
              <select name="budget"><option value="" disabled selected>—</option>${C.contact.budgets.map((b) => `<option>${b}</option>`).join('')}</select>
            </label>
            <label class="field"><span class="field__label">${t(F.timeline)}</span>
              <select name="timeline"><option value="" disabled selected>—</option>${C.contact.timelines.map((o) => `<option>${t(o)}</option>`).join('')}</select>
            </label>
          </div>
          <label class="field"><span class="field__label">${t(F.message)}</span><textarea name="message" rows="4" required></textarea></label>
          <div class="form__actions">
            <button type="submit" class="btn btn--accent btn--lg">${t(C.ui.sendBrief)}${iconArrow}</button>
            <span class="form__hint">${t(C.ui.demoForm)}</span>
          </div>
          <p class="form__sent ${store.sent ? 'is-on' : ''}" role="status" aria-live="polite">${store.sent ? t(C.ui.sent) : ''}</p>
        </form>
      </div>
    </div>
  </section>`
}

function footer() {
  return `
  <footer class="site-footer">
    <div class="shell">
      <div class="site-footer__top">
        <div class="site-footer__brand">${wordmark(26)}<span class="site-footer__tagline">${t(C.brand.tagline)}</span><span class="site-footer__places">${t(C.brand.places)}</span></div>
        <nav class="site-footer__nav" aria-label="${t(C.ui.menu)}">${C.footer.nav.map((i) => `<a href="#${i.id}">${t(i)}</a>`).join('')}</nav>
        <div class="site-footer__contact">
          <span>${C.contact.address.lines[1]}</span>
          <span>${C.contact.email.value}</span>
          <a href="#top" class="site-footer__back">${t(C.footer.back)} ↑</a>
        </div>
      </div>
      <div class="site-footer__bottom">
        <p class="site-footer__legal">${t(C.footer.legal)}</p>
        <span class="site-footer__rights">${t(C.footer.rights)}</span>
      </div>
    </div>
  </footer>`
}

/* ---------------- overlays ---------------- */
function projectPanel() {
  const p = C.projects.find((x) => x.id === store.project)
  if (!p) return ''
  const rows = [
    [t(C.ui.client), t(p.client)],
    [t(C.ui.year), p.year],
    [t(C.ui.format), t(p.format)],
    [t(C.ui.role), t(p.role)],
    [t(C.ui.runtime), t(p.runtime)],
  ]
  return `
  <div class="panel" role="dialog" aria-modal="true" aria-label="${t(p.title)}">
    <div class="panel__backdrop" data-act="panel-close"></div>
    <aside class="panel__sheet">
      <div class="panel__top"><span class="eyebrow">${t(C.ui.viewProject)}</span><button class="btn-icon" data-act="panel-close" aria-label="${t(C.ui.close)}">${closeX}</button></div>
      <div class="panel__media"><img src="${p.image}" alt="${t(p.title)}" /></div>
      <h3 class="panel__title display">${t(p.title)}</h3>
      <dl class="panel__meta">${rows.map(([k, v]) => `<div class="panel__meta-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="panel__section"><h4 class="eyebrow">${t(C.ui.approach)}</h4><p>${t(p.synopsis)}</p></div>
      <div class="panel__section"><h4 class="eyebrow">${t(C.ui.credits)}</h4><ul class="panel__credits">${p.credits.map((c) => `<li><span>${t(c.role)}</span><span class="panel__credit-name">${c.name}</span></li>`).join('')}</ul></div>
    </aside>
  </div>`
}

function reelOverlay() {
  if (!store.reel) return ''
  const frames = C.reel.frames
  const i = store.reelIndex
  return `
  <div class="reel" role="dialog" aria-modal="true" aria-label="${t(C.ui.reel)}">
    <div class="reel__backdrop" data-act="reel-close"></div>
    <div class="reel__shell">
      <div class="reel__head">
        <div class="reel__title"><span class="eyebrow eyebrow--accent">${t(C.ui.reel)}</span><span class="reel__note">${t(C.ui.reelNote)}</span></div>
        <button class="btn-icon" data-act="reel-close" aria-label="${t(C.ui.close)}">${closeX}</button>
      </div>
      <div class="reel__stage">
        ${frames.map((f, n) => `<img class="reel__frame ${n === i ? 'is-active' : ''}" src="${f.image}" alt="${t(f.caption)}" loading="${n === 0 ? 'eager' : 'lazy'}" />`).join('')}
        <div class="reel__scrim"></div>
        <div class="reel__bars"><span class="reel__bar-top"></span><span class="reel__bar-bottom"></span></div>
        <div class="reel__hud"><span class="reel__caption">${t(frames[i].caption)}</span><span class="reel__count">${pad(i + 1)} / ${pad(frames.length)}</span></div>
      </div>
      <div class="reel__controls">
        <button class="btn-ghost" data-act="reel-prev" aria-label="${t(C.ui.prev)}">‹</button>
        <button class="btn-ghost btn-ghost--play" data-act="reel-play">${store.playing ? t(C.ui.pause) : t(C.ui.play)}</button>
        <button class="btn-ghost" data-act="reel-next" aria-label="${t(C.ui.next)}">›</button>
        <div class="reel__progress">${frames.map((f, n) => `<span class="reel__tick ${n < i ? 'is-done' : ''} ${n === i ? 'is-now' : ''}"></span>`).join('')}</div>
      </div>
    </div>
  </div>`
}

function menuOverlay() {
  if (!store.menu) return ''
  return `
  <div class="mobile-menu" role="dialog" aria-modal="true" aria-label="${t(C.ui.menu)}">
    <div class="mobile-menu__top">${wordmark(18)}<button class="btn-icon" data-act="menu-close" aria-label="${t(C.ui.close)}">${closeX}</button></div>
    <nav class="mobile-menu__nav">${C.nav.map((i, n) => `<a href="#${i.id}" data-act="menu-close"><span class="mobile-menu__num">${pad(n + 1)}</span>${t(i)}</a>`).join('')}</nav>
    <div class="mobile-menu__foot"><span>${t(C.brand.places)}</span><button class="ctrl" data-act="lang">${store.lang === 'en' ? 'عربي' : 'English'}</button></div>
  </div>`
}

function overlays() {
  return projectPanel() + reelOverlay() + menuOverlay()
}

/* ---------------- render ---------------- */
let timecodeRaf = 0
let reelTimer = 0

function startTimecode() {
  cancelAnimationFrame(timecodeRaf)
  const el = q('#timecode')
  if (!el) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = '00:00:00:00'
    return
  }
  const start = performance.now()
  const tick = (now) => {
    const frames = Math.floor(((now - start) / 1000) * 24)
    const f = frames % 24
    const s = Math.floor(frames / 24) % 60
    const m = Math.floor(frames / 1440) % 60
    const h = Math.floor(frames / 86400)
    el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`
    timecodeRaf = requestAnimationFrame(tick)
  }
  timecodeRaf = requestAnimationFrame(tick)
}

function observeReveals(scope = document) {
  const nodes = Array.from(scope.querySelectorAll('[data-reveal]')).filter((n) => !n.classList.contains('is-in'))
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  nodes.forEach((n) => io.observe(n))
}

function syncChrome() {
  document.documentElement.lang = store.lang
  document.documentElement.dir = store.lang === 'ar' ? 'rtl' : 'ltr'
  document.documentElement.dataset.theme = store.theme
  document.body.classList.toggle('is-locked', Boolean(store.project || store.reel || store.menu))
  try {
    localStorage.setItem('hl-lang', store.lang)
    localStorage.setItem('hl-theme', store.theme)
  } catch {}
}

function renderOverlays() {
  let host = q('#overlay-host')
  if (!host) {
    host = document.createElement('div')
    host.id = 'overlay-host'
    document.body.appendChild(host)
  }
  host.innerHTML = overlays()
  const closeBtn = q('.panel__top .btn-icon, .reel__head .btn-icon, .mobile-menu__top .btn-icon')
  if (closeBtn) closeBtn.focus({ preventScroll: true })
}

function renderAll() {
  const y = window.scrollY
  root.innerHTML = `
    ${header()}
    <main id="top">
      ${hero()}${marquee()}${manifesto()}${workSection()}${services()}${studio()}${team()}${clients()}${contact()}
    </main>
    ${footer()}`
  syncChrome()
  renderOverlays()
  observeReveals()
  startTimecode()
  window.scrollTo({ top: y, behavior: 'instant' in window ? 'instant' : 'auto' })
}

function refreshGrid() {
  const grid = q('#work-grid')
  if (grid) {
    grid.innerHTML = workGrid()
    observeReveals(grid)
  }
  document.querySelectorAll('.chip').forEach((c) => {
    const on = c.dataset.id === store.filter
    c.classList.toggle('is-active', on)
    c.setAttribute('aria-pressed', String(on))
  })
}

function startReelTimer() {
  clearInterval(reelTimer)
  if (!store.reel || !store.playing) return
  reelTimer = setInterval(() => {
    store.reelIndex = (store.reelIndex + 1) % C.reel.frames.length
    renderOverlays()
  }, 3600)
}

/* ---------------- events ---------------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]')
  if (!el) return
  const act = el.dataset.act

  if (act === 'lang') {
    store.lang = store.lang === 'en' ? 'ar' : 'en'
    renderAll()
  } else if (act === 'theme') {
    store.theme = store.theme === 'dark' ? 'light' : 'dark'
    syncChrome()
    const btn = q('[data-act="theme"]')
    if (btn) btn.innerHTML = store.theme === 'dark' ? iconSun : iconMoon
  } else if (act === 'menu-open') {
    store.menu = true
    renderOverlays()
    syncChrome()
  } else if (act === 'menu-close') {
    store.menu = false
    renderOverlays()
    syncChrome()
  } else if (act === 'filter') {
    store.filter = el.dataset.id
    refreshGrid()
  } else if (act === 'project') {
    store.project = el.dataset.id
    renderOverlays()
    syncChrome()
  } else if (act === 'panel-close') {
    store.project = null
    renderOverlays()
    syncChrome()
  } else if (act === 'reel-open') {
    store.reel = true
    store.reelIndex = 0
    store.playing = true
    renderOverlays()
    syncChrome()
    startReelTimer()
  } else if (act === 'reel-close') {
    store.reel = false
    clearInterval(reelTimer)
    renderOverlays()
    syncChrome()
  } else if (act === 'reel-next' || act === 'reel-prev') {
    const n = C.reel.frames.length
    store.reelIndex = (store.reelIndex + (act === 'reel-next' ? 1 : n - 1)) % n
    renderOverlays()
  } else if (act === 'reel-play') {
    store.playing = !store.playing
    renderOverlays()
    startReelTimer()
  }
})

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'brief-form') return
  e.preventDefault()
  store.sent = true
  const note = q('.form__sent')
  if (note) {
    note.textContent = t(C.ui.sent)
    note.classList.add('is-on')
  }
  e.target.reset()
})

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (store.project || store.reel || store.menu) {
      store.project = null
      store.reel = false
      store.menu = false
      clearInterval(reelTimer)
      renderOverlays()
      syncChrome()
    }
    return
  }
  if (!store.reel) return
  const n = C.reel.frames.length
  if (e.key === 'ArrowRight') {
    store.reelIndex = (store.reelIndex + 1) % n
    renderOverlays()
  }
  if (e.key === 'ArrowLeft') {
    store.reelIndex = (store.reelIndex - 1 + n) % n
    renderOverlays()
  }
  if (e.key === ' ') {
    e.preventDefault()
    store.playing = !store.playing
    renderOverlays()
    startReelTimer()
  }
})

window.addEventListener(
  'scroll',
  () => {
    const header = q('#site-header')
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 32)
  },
  { passive: true },
)

/* ---------------- boot ---------------- */
try {
  const savedLang = localStorage.getItem('hl-lang')
  if (savedLang === 'ar' || savedLang === 'en') store.lang = savedLang
  const savedTheme = localStorage.getItem('hl-theme')
  if (savedTheme === 'dark' || savedTheme === 'light') store.theme = savedTheme
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) store.theme = 'dark'
} catch {}

try {
  const params = new URLSearchParams(location.search)
  const pl = params.get('lang')
  const pt = params.get('theme')
  if (pl === 'ar' || pl === 'en') store.lang = pl
  if (pt === 'dark' || pt === 'light') store.theme = pt
  if (params.has('still')) document.documentElement.classList.add('is-still')
} catch {}

renderAll()

try {
  const target = new URLSearchParams(location.search).get('scroll')
  if (target) {
    const el = document.getElementById(target)
    if (el) requestAnimationFrame(() => window.scrollTo({ top: el.offsetTop - 60, behavior: 'auto' }))
  }
} catch {}
