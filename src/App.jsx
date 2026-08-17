import { useEffect, useMemo, useRef, useState } from 'react'
import { logoDataUri } from './assets/logo'
import './App.css'

const BLOCKED = 'XXXXXXX'
const LUNCH = 'LUNCH'
const STORAGE_KEY = 'personal-studio-week-schedule-v2'

const DEFAULT_DAYS = [
  { key: 'segunda', label: 'Segunda', cols: 8, hours: {
    '06:00': ['Elaine', 'Adriele Nicolete', 'Brendon', 'Thiago Oliveira', 'Lorrany Camille', 'Ana Maria', 'Anthony', ''],
    '07:00': ['Everaldo Felix', 'Luciana', 'Anderson', 'Regiane', 'Bruna Rodrigues', 'Adrielle Cristina', 'Eliane', ''],
    '08:00': ['Viviane Simoes', 'Silvio', 'Silvio', 'Hircia', '', '', '', ''],
    '09:00': ['Jessica', '', '', '', '', '', '', ''],
    '10:00': ['Danielly', '', '', '', '', '', '', ''],
    '11:00': ['Rosangela Pinheiro', 'Indinara', '', '', '', '', '', ''],
    '12:00': [LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH],
    '13:00': ['Fernanda', 'Josiane Policarpo', 'Debora Clarinda', 'Elaine de Oliveira', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '14:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '15:00': ['Matheus henrique', 'Cinthia', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '16:00': ['Wilma', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '17:00': ['Welker', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '18:00': ['Andre Silveira', 'Carolina Machado', 'Vitor', 'Samara', '', '', '', ''],
    '19:00': ['Simone Botelho', 'Mariana de Oliveira', 'Enzo Alcantra', 'Flavia Renata', 'Walkiria', 'Wellington', 'Luciano', 'Fernanda Barbosa'],
    '20:00': ['Arnaldo César', 'Cynthia', 'Cleyver', 'Marina Dias', '', '', '', ''],
    '21:00': ['Luciana de Oliveira', 'Leandro', 'Gisele', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
  }},
  { key: 'terca', label: 'Terça', cols: 8, hours: {
    '06:00': ['Thiago Oliveira', 'Lorrany Camille', 'Cristina', 'Janaina', '', '', '', ''],
    '07:00': ['Everaldo Felix', 'Luciana', 'Elizangela', 'Bruna Rodrigues', 'Eliane', 'Daniele', '', ''],
    '08:00': ['Jessica', 'Silvio', '', '', '', '', '', ''],
    '09:00': ['Edilson', 'Christian', '', '', '', '', '', ''],
    '10:00': ['Hircia', '', '', '', '', '', '', ''],
    '11:00': ['', '', '', '', '', '', '', ''],
    '12:00': [LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH],
    '13:00': ['Josiane Policarpo', 'Eva', 'Debora Clarinda', 'Kimberly', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '14:00': ['Val Experi', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '15:00': ['Matheus henrique', 'Fernanda', 'Rosangela', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '16:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '17:00': ['Welker', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '18:00': ['Caio Lucas', 'Vitor', 'Samara', 'Luiza dos Santos', 'Mateus Amaral', '', '', ''],
    '19:00': ['Marina Dias', 'Walkiria', 'Wellington', '', '', '', '', ''],
    '20:00': ['Arnaldo César', 'Amanda', 'Ioli', '', '', '', '', ''],
    '21:00': ['Gisele', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
  }},
  { key: 'quarta', label: 'Quarta', cols: 8, hours: {
    '06:00': ['Elaine', 'Thiago Oliveira', 'Adriele Nicolete', 'Brendon', 'Lorrany Camille', 'Ana Maria', 'Janaina', 'Anthony'],
    '07:00': ['Everaldo Felix', 'Luciana', 'Regiana', 'Anderson', 'Bruna Rodrigues', 'Adrielle Cristina', 'Jessica', 'Rosangela Pinheiro'],
    '08:00': ['Viviane Simoes', 'Gabriela', '', '', '', '', '', ''],
    '09:00': ['Edilson', 'Christian', '', '', '', '', '', ''],
    '10:00': ['Danielly', '', '', '', '', '', '', ''],
    '11:00': ['Indinara', '', '', '', '', '', '', ''],
    '12:00': [LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH],
    '13:00': ['Josiane Policarpo', 'Eva', 'Debora Clarinda', 'Elaine de Oliveira', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '14:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '15:00': ['Matheus Henrique', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '16:00': ['Janaina', 'Wilma', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '17:00': ['Welker', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '18:00': ['Andre Silveira', 'Carolina Machado', 'Caio', 'Fernanda Dias', '', '', '', ''],
    '19:00': ['Flavia Renata', 'Simone Botelho', 'Mariana de Oliveira', 'Enzo Alcantra', 'Luciano', 'Fernanda Barbosa', '', ''],
    '20:00': ['Arnaldo César', 'Cynthia', 'Cleyver', 'Lucas Henrique', '', '', '', ''],
    '21:00': ['Luciana de Oliveira', 'Leandro', 'Gisele', 'Marina Dias', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
  }},
  { key: 'quinta', label: 'Quinta', cols: 8, hours: {
    '06:00': ['Elaine', 'Thiago Oliveira', 'Adriele Nicolete', 'Brendon', 'Lorrany Camille', 'Cristina', 'Mateus Amaral', ''],
    '07:00': ['Jessica', 'Elizangela', 'Eliane', 'Janaina', 'Madalena Experi', 'Daniele', '', ''],
    '08:00': ['Silvio', '', '', '', '', '', '', ''],
    '09:00': ['Edilson', 'Christian', 'Marzano', '', '', '', '', ''],
    '10:00': ['Hircia', '', '', '', '', '', '', ''],
    '11:00': ['', '', '', '', '', '', '', ''],
    '12:00': [LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH],
    '13:00': ['Josiane Policarpo', 'Elaine', 'Kimberly', 'Fernanda', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '14:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '15:00': ['Matheus henrique', 'Cinthia', 'Gabriela', 'Rosângela', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '16:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '17:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '18:00': ['Andre Silveira', 'Carolina Machado', 'Vitor', 'Samara', 'Luiza dos Santos', '', '', ''],
    '19:00': ['Simone', 'Mariana', 'Lucas', 'Marina Dias', 'Walkiria', 'Wellington', '', ''],
    '20:00': ['Arnaldo César', 'Amanda', 'Iole', '', '', '', '', ''],
    '21:00': ['Gisele', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
  }},
  { key: 'sexta', label: 'Sexta', cols: 8, hours: {
    '06:00': ['Thiago Oliveira', 'Lorrany Camille', 'Ana Maria', 'Mateus Amaral', '', '', '', ''],
    '07:00': ['Anderson', 'Regiane', 'Elizangela', 'Bruna Rodrigues', 'Adrielle Cristina', 'Eliane', '', ''],
    '08:00': ['Viviane Simoes', 'Gabriela', 'Silvio', 'Hircia', '', '', '', ''],
    '09:00': ['', '', '', '', '', '', '', ''],
    '10:00': ['', 'Danielly', '', '', '', '', '', ''],
    '11:00': ['', '', '', '', '', '', '', ''],
    '12:00': [LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH, LUNCH],
    '13:00': ['Josiane Policarpo', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '14:00': ['Eva', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '15:00': ['Matheus henrique', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '16:00': ['Wilma', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '17:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
    '18:00': ['Vitor', 'Samara', 'Luiza dos Santos', 'Marina Dias', 'Fernanda Dias', '', '', ''],
    '19:00': ['Enzo Alcantra', 'Flavia Renata', 'Luciano', 'Fernanda Barbosa', '', '', '', ''],
    '20:00': ['Cynthia', 'Cleyver', 'Luciana de Oliveira', 'Leandro', '', '', '', ''],
    '21:00': ['', '', '', '', BLOCKED, BLOCKED, BLOCKED, BLOCKED],
  }},
  { key: 'sabado', label: 'Sábado', cols: 4, hours: {
    '07:00': ['', '', '', ''],
    '08:00': ['Iole', '', 'Lorrany', 'Elizangela'],
    '09:00': ['', '', '', 'Matheus'],
    '10:00': ['Amanda', 'Fernanda Dias', '', ''],
    '11:00': ['Carolina', '', '', ''],
    '12:00': ['', '', '', ''],
  }},
]

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_DAYS))
}

function isFree(v) { return v === '' }
function isBlocked(v) { return v === BLOCKED }
function isLunch(v) { return v === LUNCH }
function isOccupied(v) { return !isFree(v) && !isBlocked(v) && !isLunch(v) }

function dayStats(day) {
  let occ = 0, free = 0, blocked = 0
  Object.values(day.hours).forEach((row) => {
    row.forEach((v) => {
      if (isLunch(v)) return
      if (isOccupied(v)) occ++
      else if (isBlocked(v)) blocked++
      else free++
    })
  })
  const total = occ + free
  const rate = total ? Math.round((occ / total) * 100) : 0
  return { occ, free, blocked, rate }
}

function uniqueStudentsCount(day) {
  const set = new Set()
  Object.values(day.hours).forEach((row) =>
    row.forEach((v) => { if (isOccupied(v)) set.add(v.trim().toLowerCase()) })
  )
  return set.size
}

function loadInitialDays() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore malformed storage and fall back to defaults
  }
  return cloneDefault()
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
    </svg>
  )
}

function UnlockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
      <path d="M8 11V7a4 4 0 0 1 7.75-1.5"></path>
    </svg>
  )
}

function Cell({ value, term, isEditing, editValue, onEditChange, onKeyDown, onBlur, onStartEdit, onRemove, onToggleBlock }) {
  if (isLunch(value)) {
    return <div className="cell lunch">Intervalo</div>
  }

  if (isBlocked(value)) {
    return (
      <div className="cell blocked">
        <span className="cname">Bloqueado</span>
        <button type="button" className="cx" aria-label="Desbloquear horário" onClick={onToggleBlock}>
          <UnlockIcon />
        </button>
      </div>
    )
  }

  if (isEditing) {
    return (
      <div className={'cell' + (isOccupied(value) ? ' occupied' : '')}>
        <input
          autoFocus
          type="text"
          value={editValue}
          placeholder="Nome do aluno"
          onChange={(e) => onEditChange(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
        />
      </div>
    )
  }

  if (isOccupied(value)) {
    const match = term && value.toLowerCase().includes(term)
    return (
      <div className={'cell occupied' + (match ? ' match' : '')}>
        <span className="cname" onClick={onStartEdit}>{value}</span>
        <button type="button" className="cx" aria-label="Remover aluno" onClick={onRemove}>×</button>
      </div>
    )
  }

  return (
    <div className="cell">
      <span className="cname" onClick={onStartEdit}>+ vaga livre</span>
      <button type="button" className="cx" aria-label="Bloquear horário" onClick={onToggleBlock}>
        <LockIcon />
      </button>
    </div>
  )
}

function App() {
  const [days, setDays] = useState(loadInitialDays)
  const [activeDay, setActiveDay] = useState('segunda')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [editing, setEditing] = useState(null) // { dayKey, hour, idx }
  const [editValue, setEditValue] = useState('')
  const [banner, setBanner] = useState('')

  const bannerTimeout = useRef(null)
  const skipBlurRef = useRef(false)
  const searchBoxRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(days))
    } catch {
      showBanner('Erro ao salvar. Suas alterações podem não persistir.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days])

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  function showBanner(msg) {
    setBanner(msg)
    if (bannerTimeout.current) clearTimeout(bannerTimeout.current)
    bannerTimeout.current = setTimeout(() => setBanner(''), 3500)
  }

  function setSlot(dayKey, hour, idx, value) {
    setDays((prev) =>
      prev.map((d) => {
        if (d.key !== dayKey) return d
        return {
          ...d,
          hours: {
            ...d.hours,
            [hour]: d.hours[hour].map((v, i) => (i === idx ? value : v)),
          },
        }
      })
    )
  }

  function toggleBlock(dayKey, hour, idx, current) {
    setSlot(dayKey, hour, idx, isBlocked(current) ? '' : BLOCKED)
  }

  function startEdit(hour, idx, current) {
    setEditing({ dayKey: activeDay, hour, idx })
    setEditValue(current)
  }

  function commitEdit() {
    if (!editing) return
    setSlot(editing.dayKey, editing.hour, editing.idx, editValue.trim())
    setEditing(null)
  }

  function handleEditKeyDown(e) {
    if (e.key === 'Enter') {
      commitEdit()
    } else if (e.key === 'Escape') {
      skipBlurRef.current = true
      setEditing(null)
    }
  }

  function handleEditBlur() {
    if (skipBlurRef.current) {
      skipBlurRef.current = false
      return
    }
    commitEdit()
  }

  function handleReset() {
    if (window.confirm('Isso vai apagar todas as alterações feitas e restaurar a agenda original. Continuar?')) {
      setDays(cloneDefault())
      showBanner('Dados originais restaurados.')
    }
  }

  const day = useMemo(() => days.find((d) => d.key === activeDay), [days, activeDay])
  const term = searchTerm.trim().toLowerCase()

  const searchResults = useMemo(() => {
    if (term.length < 2) return []
    const results = []
    days.forEach((d) => {
      Object.entries(d.hours).forEach(([hour, row]) => {
        row.forEach((v) => {
          if (isOccupied(v) && v.toLowerCase().includes(term)) {
            results.push({ day: d.label, key: d.key, hour, name: v })
          }
        })
      })
    })
    return results
  }, [days, term])

  const stats = dayStats(day)
  const uniqueStudents = uniqueStudentsCount(day)

  return (
    <div className="wrap">
      <header>
        <div className="title-row">
          {logoDataUri ? (
            <img className="logo-img" src={logoDataUri} alt="Studio Virtus" />
          ) : (
            <div className="logo-placeholder">STUDIO VIRTUS</div>
          )}
          <div className="title-block">
            <span className="eyebrow">Studio Virtus</span>
            <h1>Dashboard de Agenda</h1>
            <p>Controle de vagas e alunos por horário — semana completa</p>
          </div>
        </div>
        <div className="search-box" ref={searchBoxRef}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Buscar aluno na semana..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setSearchOpen(true)
            }}
            onFocus={() => setSearchOpen(true)}
          />
          <div className={'search-results' + (searchOpen && term.length >= 2 ? ' show' : '')}>
            {term.length >= 2 && searchResults.length === 0 && (
              <div className="sr-empty">Nenhum aluno encontrado.</div>
            )}
            {searchResults.slice(0, 30).map((r, i) => (
              <div
                key={i}
                className="sr-item"
                onClick={() => {
                  setActiveDay(r.key)
                  setSearchOpen(false)
                }}
              >
                <b>{r.name}</b> — {r.day} <span>{r.hour}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className={'status-banner' + (banner ? ' show' : '')}>{banner}</div>

      <div className="week-overview">
        <div className="week-overview-head">
          <h2>Ocupação da semana</h2>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Restaurar dados originais
          </button>
        </div>
        <div className="bars">
          {days.map((d) => {
            const s = dayStats(d)
            return (
              <button
                key={d.key}
                type="button"
                className={'bar-col' + (d.key === activeDay ? ' active' : '')}
                onClick={() => setActiveDay(d.key)}
              >
                <span className="bpct">{s.rate}%</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: s.rate + '%' }}></div>
                </div>
                <span className="blabel">{d.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="tabs">
        {days.map((d) => (
          <div
            key={d.key}
            className={'tab' + (d.key === activeDay ? ' active' : '')}
            onClick={() => setActiveDay(d.key)}
          >
            {d.label}
          </div>
        ))}
      </div>

      <div className="stats">
        <div className="stat-card occ">
          <div className="num">{stats.occ}</div>
          <div className="lbl">Aulas ocupadas</div>
        </div>
        <div className="stat-card free">
          <div className="num">{stats.free}</div>
          <div className="lbl">Vagas livres</div>
        </div>
        <div className="stat-card rate">
          <div className="num">{stats.rate}%</div>
          <div className="lbl">Taxa de ocupação</div>
        </div>
        <div className="stat-card blocked">
          <div className="num">{uniqueStudents}</div>
          <div className="lbl">Alunos únicos no dia</div>
        </div>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Horário</th>
              {Array.from({ length: day.cols }, (_, i) => (
                <th key={i}>Aluno {i + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(day.hours).map(([hour, row]) => {
              const lunchRow = row.every(isLunch)
              return (
                <tr key={hour} className={lunchRow ? 'row-lunch' : ''}>
                  <td>
                    <div className="hcell">{hour}</div>
                  </td>
                  {row.map((v, idx) => {
                    const isEditingThis =
                      editing && editing.dayKey === activeDay && editing.hour === hour && editing.idx === idx
                    return (
                      <td key={idx}>
                        <Cell
                          value={v}
                          term={term}
                          isEditing={isEditingThis}
                          editValue={editValue}
                          onEditChange={setEditValue}
                          onKeyDown={handleEditKeyDown}
                          onBlur={handleEditBlur}
                          onStartEdit={() => startEdit(hour, idx, v)}
                          onRemove={() => setSlot(activeDay, hour, idx, '')}
                          onToggleBlock={() => toggleBlock(activeDay, hour, idx, v)}
                        />
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="legend">
        <span><i className="dot occ"></i> Ocupado — clique para editar ou remover</span>
        <span><i className="dot free"></i> Vaga livre — clique para adicionar aluno ou no cadeado para bloquear</span>
        <span><i className="dot blk"></i> Bloqueado — clique no cadeado para liberar</span>
        <span><i className="dot lun"></i> Intervalo</span>
      </div>

      <footer>Gerado a partir do Agenda_Personal_Studio.xlsx</footer>
    </div>
  )
}

export default App
