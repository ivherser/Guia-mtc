import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { modules, allLessons, type Module, type Lesson } from './data/modules'
import { points, meridians, type Point } from './data/points'
import { questions, cases, patterns, comparePairs, tongueGuide } from './data/practice'

type Tab = 'biblioteca' | 'diagnostico' | 'hoy' | 'atlas' | 'perfil'
interface Store { saved: string[]; read: string[]; recent: string[]; xp: number; days: string[]; quizBest: number }
const KEY = 'guia-mtc-v1'
const empty: Store = { saved: [], read: [], recent: [], xp: 0, days: [], quizBest: 0 }
function load(): Store { try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return empty } }

const clock = [
 { id:'VB', name:'Vesícula Biliar', from:23, to:1 }, { id:'H', name:'Hígado', from:1, to:3 },
 { id:'P', name:'Pulmón', from:3, to:5 }, { id:'IG', name:'Intestino Grueso', from:5, to:7 },
 { id:'E', name:'Estómago', from:7, to:9 }, { id:'B', name:'Bazo', from:9, to:11 },
 { id:'C', name:'Corazón', from:11, to:13 }, { id:'ID', name:'Intestino Delgado', from:13, to:15 },
 { id:'V', name:'Vejiga', from:15, to:17 }, { id:'R', name:'Riñón', from:17, to:19 },
 { id:'PC', name:'Pericardio', from:19, to:21 }, { id:'SJ', name:'San Jiao', from:21, to:23 },
]
function nowChannel(d = new Date()) {
  const h = d.getHours()
  const c = clock.find(c => c.from === 23 ? (h >= 23 || h < 1) : (h >= c.from && h < c.to))!
  const end = new Date(d); end.setMinutes(0, 0, 0)
  if (c.from === 23 && h >= 23) end.setDate(end.getDate() + 1)
  end.setHours(c.to)
  const mins = Math.max(0, Math.round((end.getTime() - d.getTime()) / 60000))
  return { ...c, mins }
}
const pad = (n: number) => String(n).padStart(2, '0')

function Icon({ name }: { name: string }) {
  const p: Record<string, ReactNode> = {
    yin: <><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18 4.5 4.5 0 0 1 0-9 4.5 4.5 0 0 0 0-9z" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor" stroke="none"/></>,
    book: <path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z M4 17a3 3 0 0 1 3-3h13"/>,
    hand: <path d="M8 21v-8M8 13V6a1.5 1.5 0 0 1 3 0v6V4.5a1.5 1.5 0 0 1 3 0V12V6a1.5 1.5 0 0 1 3 0v7c0 5-3 8-7 8s-5-2-6.5-6L3 12c-.4-1.2 1-2 2-1l3 3"/>,
    clip: <><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 12h6M9 16h4"/></>,
    nodes: <><circle cx="12" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M10.5 8.5 7.5 15M13.5 8.5l3 6.5M9 18h6"/></>,
    bowl: <path d="M3 12h18a9 9 0 0 1-18 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>,
    mortar: <path d="M4 10h16a8 8 0 0 1-16 0zM14 3l6 6M8 21h8"/>,
    hands: <path d="M7 21c-2-4-2-9 1-13M17 21c2-4 2-9-1-13M12 4v10M8 10l4 3 4-3"/>,
    lotus: <path d="M12 20c-4 0-8-3-9-7 3 0 6 1 8 3-1-4 0-8 1-11 1 3 2 7 1 11 2-2 5-3 8-3-1 4-5 7-9 7z"/>,
    ear: <path d="M7 10a5 5 0 0 1 10 0c0 4-3 5-3 8a3 3 0 0 1-6 0M10 10a2.5 2.5 0 0 1 5 0c0 2-1.5 2.5-1.5 4"/>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    steth: <><path d="M6 3v6a4 4 0 0 0 8 0V3M6 3H4M14 3h2M10 13v3a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/></>,
    body: <><circle cx="12" cy="4" r="2"/><path d="M12 7v6M5 10l7-2 7 2M12 13l-4 8M12 13l4 8"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4z"/>,
    check: <path d="m4 12 5 5L20 6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[name] || p.book}</svg>
}

export default function App() {
  const [tab, setTab] = useState<Tab>('hoy')
  const [store, setStore] = useState<Store>(load)
  const [openModule, setOpenModule] = useState<Module | null>(null)
  const [lesson, setLesson] = useState<(Lesson & { moduleTitle: string }) | null>(null)
  const [point, setPoint] = useState<Point | null>(null)
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(store)) }, [store])
  const today = new Date().toISOString().slice(0, 10)
  const touch = () => setStore(s => s.days.includes(today) ? s : { ...s, days: [...s.days, today] })
  const openLesson = (l: Lesson & { moduleTitle: string }) => {
    setLesson(l); touch()
    setStore(s => ({ ...s, recent: [l.id, ...s.recent.filter(r => r !== l.id)].slice(0, 12) }))
  }
  const toggleSave = (id: string) => setStore(s => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter(x => x !== id) : [...s.saved, id] }))
  const markRead = (id: string) => setStore(s => s.read.includes(id) ? s : { ...s, read: [...s.read, id], xp: s.xp + 10 })
  const streak = useMemo(() => {
    let n = 0; const d = new Date()
    while (store.days.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1) }
    return n
  }, [store.days])

  return <div className="app">
    <header className="top">
      <div className="brand"><span className="logo"><Icon name="yin"/></span> Guía MTC <span className="ver">v1.1</span></div>
      <div className="xp">{store.xp} XP · racha {streak} d</div>
    </header>
    <p className="disclaimer">App de estudio de Medicina Tradicional China. Contenido educativo: no es diagnóstico ni tratamiento y no sustituye la valoración de un profesional sanitario. Ante síntomas, acude a tu centro de salud.</p>

    {lesson ? <LessonView lesson={lesson} saved={store.saved.includes(lesson.id)} read={store.read.includes(lesson.id)}
        onBack={() => setLesson(null)} onSave={() => toggleSave(lesson.id)} onRead={() => markRead(lesson.id)} />
    : point ? <PointView point={point} onBack={() => setPoint(null)} />
    : openModule ? <ModuleView mod={openModule} store={store} onBack={() => setOpenModule(null)}
        onLesson={l => openLesson({ ...l, moduleTitle: openModule.title })} />
    : <>
      {tab === 'biblioteca' && <Biblioteca store={store} onModule={setOpenModule} onLesson={openLesson} />}
      {tab === 'diagnostico' && <Diagnostico onLesson={openLesson} />}
      {tab === 'hoy' && <Hoy store={store} onLesson={openLesson} go={setTab} onModule={setOpenModule} />}
      {tab === 'atlas' && <Atlas onPoint={setPoint} />}
      {tab === 'perfil' && <Perfil store={store} streak={streak} onLesson={openLesson} />}
    </>}

    <nav className="bottom">
      {([['biblioteca','Biblioteca','book'],['diagnostico','Diagnóstico','steth'],['hoy','Hoy','yin'],['atlas','Atlas','body'],['perfil','Perfil','user']] as [Tab,string,string][]).map(([t,label,icon]) =>
        <button key={t} className={tab === t && !lesson && !point && !openModule ? 'active' : ''} onClick={() => { setTab(t); setLesson(null); setPoint(null); setOpenModule(null) }}>
          <Icon name={icon}/><span>{label}</span>
        </button>)}
    </nav>
  </div>
}

function Biblioteca({ store, onModule, onLesson }: { store: Store; onModule: (m: Module) => void; onLesson: (l: Lesson & { moduleTitle: string }) => void }) {
  const [mode, setMode] = useState<'modulos' | 'guardados' | 'recientes' | 'prueba'>('modulos')
  const sections = [...new Set(modules.map(m => m.section))]
  const list = (ids: string[]) => ids.map(id => allLessons.find(l => l.id === id)).filter(Boolean) as (Lesson & { moduleTitle: string })[]
  return <main>
    <h1>Biblioteca</h1>
    <div className="pills">
      {([['modulos','Módulos'],['guardados','Guardados'],['recientes','Recientes'],['prueba','Ponte a prueba']] as const).map(([m,l]) =>
        <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{l}</button>)}
    </div>
    {mode === 'modulos' && sections.map(sec => <section key={sec}>
      <h2>{sec}</h2>
      <div className="grid">{modules.filter(m => m.section === sec).map(m =>
        <button key={m.id} className="card" onClick={() => onModule(m)}>
          <span className="cardicon"><Icon name={m.icon}/></span>
          <strong>{m.title}</strong><small>{m.subtitle}</small>
          <small className="muted">{m.lessons.filter(l => store.read.includes(l.id)).length}/{m.lessons.length} lecciones</small>
        </button>)}</div>
    </section>)}
    {mode === 'guardados' && <LessonList items={list(store.saved)} empty="Aún no has guardado lecciones. Toca «Guardar» dentro de una lección." onLesson={onLesson} />}
    {mode === 'recientes' && <LessonList items={list(store.recent)} empty="Todavía no has abierto ninguna lección." onLesson={onLesson} />}
    {mode === 'prueba' && <Prueba />}
  </main>
}
function LessonList({ items, empty, onLesson }: { items: (Lesson & { moduleTitle: string })[]; empty: string; onLesson: (l: Lesson & { moduleTitle: string }) => void }) {
  if (!items.length) return <p className="muted pad">{empty}</p>
  return <div className="rows">{items.map(l =>
    <button key={l.id} className="row" onClick={() => onLesson(l)}>
      <span><strong>{l.title}</strong><small>{l.moduleTitle} · {l.minutes} min</small></span><span aria-hidden="true">›</span>
    </button>)}</div>
}
function ModuleView({ mod, store, onBack, onLesson }: { mod: Module; store: Store; onBack: () => void; onLesson: (l: Lesson) => void }) {
  return <main>
    <button className="back" onClick={onBack}>‹ Biblioteca</button>
    <h1>{mod.title}</h1><p className="muted">{mod.subtitle}</p>
    <div className="rows">{mod.lessons.map((l, i) =>
      <button key={l.id} className="row" onClick={() => onLesson(l)}>
        <span className="num">{store.read.includes(l.id) ? '✓' : i + 1}</span>
        <span><strong>{l.title}</strong><small>{l.minutes} min{store.saved.includes(l.id) ? ' · guardada' : ''}</small></span>
        <span aria-hidden="true">›</span>
      </button>)}</div>
  </main>
}
function LessonView({ lesson, saved, read, onBack, onSave, onRead }: { lesson: Lesson & { moduleTitle: string }; saved: boolean; read: boolean; onBack: () => void; onSave: () => void; onRead: () => void }) {
  return <main className="reading">
    <button className="back" onClick={onBack}>‹ Volver</button>
    <p className="muted">{lesson.moduleTitle} · {lesson.minutes} min</p>
    <h1>{lesson.title}</h1>
    {lesson.body.map((p, i) => <p key={i}>{p}</p>)}
    {lesson.key && <div className="keybox"><strong>Idea clave.</strong> {lesson.key}</div>}
    <div className="actions">
      <button className="btn ghost" onClick={onSave}><Icon name="bookmark"/> {saved ? 'Guardada' : 'Guardar'}</button>
      <button className="btn" disabled={read} onClick={onRead}>{read ? 'Leída ✓' : 'Marcar leída (+10 XP)'}</button>
    </div>
  </main>
}

function Hoy({ store, onLesson, go, onModule }: { store: Store; onLesson: (l: Lesson & { moduleTitle: string }) => void; go: (t: Tab) => void; onModule: (m: Module) => void }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t) }, [])
  const c = nowChannel(now)
  const last = allLessons.find(l => l.id === store.recent[0]) || allLessons[0]
  const next = allLessons.find(l => !store.read.includes(l.id)) || allLessons[0]
  return <main>
    <h1>Hoy</h1>
    <div className="darkcard">
      <small>FLUYE AHORA · {pad(c.from)}–{pad(c.to)} h</small>
      <strong>{c.name} ({c.id})</strong>
      <span>Quedan {c.mins} min · Reloj de los órganos</span>
    </div>
    <div className="rows">
      <button className="row" onClick={() => onLesson(last)}><span><small>CONTINUAR</small><strong>{last.title}</strong><small>{last.moduleTitle} · {last.minutes} min</small></span><span>›</span></button>
      <button className="row" onClick={() => onLesson(next)}><span><small>SIGUIENTE LECCIÓN</small><strong>{next.title}</strong><small>{next.moduleTitle} · {next.minutes} min</small></span><span>›</span></button>
    </div>
    <h2>¿Qué más quieres estudiar?</h2>
    <div className="rows">
      <button className="row" onClick={() => onModule(modules[0])}><span><strong>Fundamentos</strong><small>Yin-yang, qi, cinco elementos</small></span><span>›</span></button>
      <button className="row" onClick={() => go('atlas')}><span><strong>Fichas de puntos</strong><small>Busca un punto y aprende a localizarlo</small></span><span>›</span></button>
      <button className="row" onClick={() => go('diagnostico')}><span><strong>Diferencial de estudio</strong><small>Marca signos y ordena patrones teóricos</small></span><span>›</span></button>
      <button className="row" onClick={() => onModule(modules.find(m => m.id === 'dietetica')!)}><span><strong>Dietética</strong><small>Alimentos, sabores y naturaleza</small></span><span>›</span></button>
      <button className="row" onClick={() => onModule(modules.find(m => m.id === 'hierbas')!)}><span><strong>Hierbas y fórmulas</strong><small>Materia médica clásica como estudio</small></span><span>›</span></button>
    </div>
    <p className="muted pad">Progreso guardado solo en este dispositivo (sin cuenta ni servidor en esta fase).</p>
  </main>
}

function Diagnostico({ onLesson }: { onLesson: (l: Lesson & { moduleTitle: string }) => void }) {
  const [mode, setMode] = useState<'metodos' | 'herramientas'>('metodos')
  const [tool, setTool] = useState<string | null>(null)
  const diag = modules.find(m => m.id === 'diagnostico')!
  const pat = modules.find(m => m.id === 'patrones')!
  if (tool === 'diferencial') return <Diferencial onBack={() => setTool(null)} />
  if (tool === 'comparar') return <main><button className="back" onClick={() => setTool(null)}>‹ Herramientas</button><h1>Comparar síndromes</h1>
    <p className="muted">La pista que distingue dos patrones parecidos, para estudiar.</p>
    {comparePairs.map((p, i) => <div key={i} className="panel"><strong>{p.a}</strong> frente a <strong>{p.b}</strong><p>{p.clue}</p></div>)}</main>
  if (tool === 'lengua') return <main><button className="back" onClick={() => setTool(null)}>‹ Herramientas</button><h1>Atlas de lengua</h1>
    <p className="muted">Descripciones de estudio (color, saburra, forma y humedad), sin fotos de pacientes.</p>
    <div className="grid">{tongueGuide.map(t => <div key={t.title} className="card static">
      <span className="tongue" style={{ background: t.tone }} /><strong>{t.title}</strong><small>{t.body}</small></div>)}</div></main>
  if (tool === 'reloj') return <Reloj onBack={() => setTool(null)} />
  return <main>
    <h1>Diagnóstico</h1>
    <div className="pills">
      <button className={mode === 'metodos' ? 'on' : ''} onClick={() => setMode('metodos')}>Métodos</button>
      <button className={mode === 'herramientas' ? 'on' : ''} onClick={() => setMode('herramientas')}>Herramientas</button>
    </div>
    {mode === 'metodos' && <>
      <h2>Métodos</h2>
      <LessonList items={diag.lessons.map(l => ({ ...l, moduleTitle: diag.title }))} empty="" onLesson={onLesson} />
      <h2>Interpretar los signos</h2>
      <LessonList items={pat.lessons.map(l => ({ ...l, moduleTitle: pat.title }))} empty="" onLesson={onLesson} />
    </>}
    {mode === 'herramientas' && <div className="rows">
      {([['diferencial','Diferencial de estudio','Marca signos y ordena los patrones teóricos. No es un diagnóstico.'],
        ['comparar','Comparar síndromes','La pista que distingue dos patrones parecidos.'],
        ['lengua','Atlas de lengua','Color, saburra, forma y humedad como estudio.'],
        ['reloj','Reloj de los órganos','Qué canal fluye a cada hora.']] as const).map(([id,t,s]) =>
        <button key={id} className="row" onClick={() => setTool(id)}><span><strong>{t}</strong><small>{s}</small></span><span>›</span></button>)}
    </div>}
  </main>
}
function Reloj({ onBack }: { onBack: () => void }) {
  const c = nowChannel()
  return <main><button className="back" onClick={onBack}>‹ Herramientas</button><h1>Reloj de los órganos</h1>
    <p className="muted">Cada canal tiene su franja de dos horas de máxima actividad en el modelo clásico. Ahora fluye {c.name} y quedan {c.mins} min.</p>
    <div className="rows">{clock.map(x =>
      <div key={x.id} className={'row static' + (x.id === c.id ? ' highlight' : '')}>
        <span><strong>{x.name} ({x.id})</strong><small>{pad(x.from)}–{pad(x.to)} h</small></span>
        {x.id === c.id && <span className="badge">ahora</span>}
      </div>)}</div></main>
}
function Diferencial({ onBack }: { onBack: () => void }) {
  const allSigns = [...new Set(patterns.flatMap(p => p.signs))].sort()
  const [sel, setSel] = useState<string[]>([])
  const ranked = patterns.map(p => ({ p, hits: p.signs.filter(s => sel.includes(s)) }))
    .filter(r => r.hits.length).sort((a, b) => b.hits.length - a.hits.length)
  return <main>
    <button className="back" onClick={onBack}>‹ Herramientas</button>
    <h1>Diferencial de estudio</h1>
    <p className="warn">Ejercicio de estudio: ordena patrones teóricos según los signos marcados. No es un diagnóstico ni una recomendación de tratamiento. Ante síntomas reales, profesional sanitario.</p>
    <h2>Marca signos</h2>
    <div className="chips">{allSigns.map(s =>
      <button key={s} className={sel.includes(s) ? 'chip on' : 'chip'}
        onClick={() => setSel(sel.includes(s) ? sel.filter(x => x !== s) : [...sel, s])}>{s}</button>)}</div>
    {sel.length > 0 && <><h2>Patrones ordenados ({ranked.length})</h2>
      {ranked.map(({ p, hits }) => <div key={p.id} className="panel">
        <strong>{p.name}</strong> <span className="badge">{hits.length}/{p.signs.length} signos</span>
        <p>{p.summary}</p><small>Coinciden: {hits.join(', ')}.</small>
      </div>)}
      <button className="btn ghost" onClick={() => setSel([])}>Limpiar signos</button></>}
  </main>
}

function BodySvg({ view, pts, selected, onPoint }: { view: 'front' | 'back'; pts: Point[]; selected?: string; onPoint: (p: Point) => void }) {
  return <svg viewBox="0 0 100 112" className="body" role="img" aria-label={view === 'front' ? 'Silueta frontal' : 'Silueta posterior'}>
    <circle cx="50" cy="8" r="6" />
    <path d="M42 15 Q50 13 58 15 L64 20 L72 46 L66 48 L60 30 L60 58 L58 104 L52 104 L50 66 L48 104 L42 104 L40 58 L40 30 L34 48 L28 46 L36 20 Z" />
    {pts.filter(p => p.view === view).map(p =>
      <g key={p.code} onClick={() => onPoint(p)} className="dot">
        <circle cx={p.x} cy={p.y * 1.08} r={selected && p.meridian === selected ? 2.4 : 1.7} />
        <title>{p.code} {p.name}</title>
      </g>)}
  </svg>
}
function Atlas({ onPoint }: { onPoint: (p: Point) => void }) {
  const [mode, setMode] = useState<'puntos' | 'meridianos' | 'fichas'>('puntos')
  const [view, setView] = useState<'front' | 'back'>('front')
  const [mer, setMer] = useState('P')
  const [q, setQ] = useState('')
  const [fMer, setFMer] = useState('todos')
  const merPoints = points.filter(p => p.meridian === mer)
  const found = points.filter(p =>
    (fMer === 'todos' || p.meridian === fMer) &&
    (p.code + p.name + p.pinyin + p.uses + p.region).toLowerCase().includes(q.toLowerCase()))
  return <main>
    <h1>Atlas</h1>
    <div className="pills">
      {([['puntos','Puntos'],['meridianos','Meridianos'],['fichas','Fichas']] as const).map(([m,l]) =>
        <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{l}</button>)}
    </div>
    {mode !== 'fichas' && <>
      <div className="pills small">
        <button className={view === 'front' ? 'on' : ''} onClick={() => setView('front')}>Frente</button>
        <button className={view === 'back' ? 'on' : ''} onClick={() => setView('back')}>Espalda</button>
      </div>
      <BodySvg view={view} pts={mode === 'meridianos' ? merPoints : points} selected={mode === 'meridianos' ? mer : undefined} onPoint={onPoint} />
      <p className="muted pad">Silueta 2D de estudio con {points.length} puntos clave tocables. La localización exacta se aprende con atlas anatómico y práctica supervisada.</p>
    </>}
    {mode === 'meridianos' && <>
      <div className="chips">{meridians.map(m =>
        <button key={m.id} className={mer === m.id ? 'chip on' : 'chip'} onClick={() => setMer(m.id)}>{m.name} ({m.id})</button>)}</div>
      <h2>{meridians.find(m => m.id === mer)?.name} · {meridians.find(m => m.id === mer)?.hours}</h2>
      <p className="muted">Recorrido en orden con los puntos clave incluidos ({merPoints.length}).</p>
      <PointRows items={merPoints} onPoint={onPoint} />
    </>}
    {mode === 'fichas' && <>
      <label className="search"><Icon name="search"/>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Código, nombre o síntoma" /></label>
      <div className="chips">
        <button className={fMer === 'todos' ? 'chip on' : 'chip'} onClick={() => setFMer('todos')}>Todos</button>
        {meridians.map(m => <button key={m.id} className={fMer === m.id ? 'chip on' : 'chip'} onClick={() => setFMer(m.id)}>{m.id}</button>)}
      </div>
      <p className="muted">{found.length} fichas de {points.length} (fase 1: puntos clave, no los 362 clásicos)</p>
      <PointRows items={found} onPoint={onPoint} />
    </>}
  </main>
}
function PointRows({ items, onPoint }: { items: Point[]; onPoint: (p: Point) => void }) {
  if (!items.length) return <p className="muted pad">Sin resultados con ese filtro.</p>
  return <div className="rows">{items.map(p =>
    <button key={p.code} className="row" onClick={() => onPoint(p)}>
      <span><strong>{p.code}</strong> {p.chars} · {p.pinyin}<br/><strong>{p.name}</strong>
      <small>{p.location}</small><small>{p.region}{p.category ? ' · ' + p.category : ''}</small></span><span>›</span>
    </button>)}</div>
}
function PointView({ point, onBack }: { point: Point; onBack: () => void }) {
  const m = meridians.find(x => x.id === point.meridian)
  return <main className="reading">
    <button className="back" onClick={onBack}>‹ Atlas</button>
    <p className="muted">{m?.name} ({point.meridian}) · {point.region}{point.category ? ' · ' + point.category : ''}</p>
    <h1>{point.code} {point.chars} · {point.pinyin}</h1>
    <h2 className="pointname">{point.name}</h2>
    <div className="panel"><strong>Localización.</strong><p>{point.location}</p></div>
    <div className="panel"><strong>Funciones tradicionales.</strong><p>{point.functions}</p></div>
    <div className="panel"><strong>Indicaciones tradicionales (estudio).</strong><p>{point.uses}</p></div>
    {point.caution && <p className="warn">Cautela: {point.caution}</p>}
    <p className="muted">Ficha de estudio. La punción es una técnica sanitaria que requiere formación y titulación según la normativa aplicable.</p>
  </main>
}

function Prueba() {
  const [mode, setMode] = useState<'menu' | 'quiz' | 'casos'>('menu')
  if (mode === 'quiz') return <Quiz onBack={() => setMode('menu')} />
  if (mode === 'casos') return <Casos onBack={() => setMode('menu')} />
  return <div className="grid">
    <button className="card" onClick={() => setMode('quiz')}><span className="cardicon"><Icon name="clip"/></span>
      <strong>Exámenes</strong><small>{questions.length} preguntas por módulo, con explicación</small></button>
    <button className="card" onClick={() => setMode('casos')}><span className="cardicon"><Icon name="book"/></span>
      <strong>Casos clínicos</strong><small>{cases.length} casos ficticios de razonamiento paso a paso</small></button>
  </div>
}
function Quiz({ onBack }: { onBack: () => void }) {
  const mods = ['Todos', ...new Set(questions.map(q => q.module))]
  const [mod, setMod] = useState('Todos')
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const list = questions.filter(q => mod === 'Todos' || q.module === mod)
  const q = list[idx]
  const reset = (m: string) => { setMod(m); setIdx(0); setPicked(null); setScore(0) }
  return <div>
    <button className="back" onClick={onBack}>‹ Ponte a prueba</button>
    <div className="chips">{mods.map(m =>
      <button key={m} className={mod === m ? 'chip on' : 'chip'} onClick={() => reset(m)}>{m}</button>)}</div>
    {!q ? <div className="panel"><strong>Resultado: {score}/{list.length}</strong>
      <p>{score === list.length ? 'Pleno. A por los casos clínicos.' : 'Repasa las explicaciones y vuelve a intentarlo.'}</p>
      <button className="btn" onClick={() => reset(mod)}>Repetir</button></div>
    : <div className="panel">
      <small className="muted">{q.module} · {idx + 1}/{list.length} · aciertos {score}</small>
      <h2>{q.q}</h2>
      <div className="options">{q.options.map((o, i) =>
        <button key={i} disabled={picked !== null}
          className={'option' + (picked !== null ? (i === q.answer ? ' good' : i === picked ? ' bad' : '') : '')}
          onClick={() => { setPicked(i); if (i === q.answer) setScore(score + 1) }}>{o}</button>)}</div>
      {picked !== null && <><p className={picked === q.answer ? 'ok' : 'ko'}>{picked === q.answer ? 'Correcto.' : 'No es esa.'} {q.why}</p>
        <button className="btn" onClick={() => { setIdx(idx + 1); setPicked(null) }}>Siguiente</button></>}
    </div>}
  </div>
}
function Casos({ onBack }: { onBack: () => void }) {
  const [caseId, setCaseId] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const c = cases.find(x => x.id === caseId)
  if (!c) return <div><button className="back" onClick={onBack}>‹ Ponte a prueba</button>
    <p className="muted">Casos ficticios para practicar el razonamiento por patrones.</p>
    <div className="rows">{cases.map(x =>
      <button key={x.id} className="row" onClick={() => { setCaseId(x.id); setStep(0); setPicked(null) }}>
        <span><strong>{x.title}</strong><small>{x.steps.length} pasos</small></span><span>›</span></button>)}</div></div>
  const s = c.steps[step]
  return <div>
    <button className="back" onClick={() => setCaseId(null)}>‹ Casos</button>
    <h2>{c.title}</h2><p>{c.story}</p>
    {!s ? <div className="keybox">{c.conclusion}</div>
    : <div className="panel"><small className="muted">Paso {step + 1}/{c.steps.length}</small>
      <h2>{s.prompt}</h2>
      <div className="options">{s.options.map((o, i) =>
        <button key={i} disabled={picked !== null}
          className={'option' + (picked !== null ? (i === s.answer ? ' good' : i === picked ? ' bad' : '') : '')}
          onClick={() => setPicked(i)}>{o}</button>)}</div>
      {picked !== null && <><p className={picked === s.answer ? 'ok' : 'ko'}>{picked === s.answer ? 'Correcto.' : 'Revisa el razonamiento.'} {s.why}</p>
        <button className="btn" onClick={() => { setStep(step + 1); setPicked(null) }}>Siguiente paso</button></>}
    </div>}
  </div>
}

function Perfil({ store, streak, onLesson }: { store: Store; streak: number; onLesson: (l: Lesson & { moduleTitle: string }) => void }) {
  const saved = store.saved.map(id => allLessons.find(l => l.id === id)).filter(Boolean) as (Lesson & { moduleTitle: string })[]
  return <main>
    <h1>Perfil</h1>
    <div className="grid">
      <div className="card static"><strong>{store.xp} XP</strong><small>Experiencia de estudio</small></div>
      <div className="card static"><strong>{streak} días</strong><small>Racha actual</small></div>
      <div className="card static"><strong>{store.read.length}/{allLessons.length}</strong><small>Lecciones leídas</small></div>
      <div className="card static"><strong>{store.saved.length}</strong><small>Lecciones guardadas</small></div>
    </div>
    <h2>Guardados</h2>
    <LessonList items={saved} empty="Sin guardados todavía." onLesson={onLesson} />
    <p className="muted pad">Sin cuenta en esta fase: progreso, guardados y racha viven solo en este dispositivo. Si borras los datos del navegador, se pierden.</p>
  </main>
}
