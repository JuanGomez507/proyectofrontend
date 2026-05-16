import { useState, useEffect, useCallback } from 'react'
import ReactDOM from 'react-dom'
import styles from './AccessibilityWidget.module.css'

const FONT_LEVELS = ['1rem', '1.15rem', '1.3rem']
const FONT_LABELS = ['Normal', 'Grande', 'Muy grande']
const MAG_ZOOM    = 1.5
const MAG_LENS    = 180

export default function AccessibilityWidget() {
  const [open,       setOpen]       = useState(false)
  const [fontLevel,  setFontLevel]  = useState(0)
  const [contrast,   setContrast]   = useState(false)
  const [magnifier,  setMagnifier]  = useState(false)
  const [magPos,     setMagPos]     = useState({ x: -999, y: -999 })
  const [underline,  setUnderline]  = useState(false)
  const [spacing,    setSpacing]    = useState(false)

  // --- Font size ---
  useEffect(() => {
    document.documentElement.style.fontSize = FONT_LEVELS[fontLevel]
  }, [fontLevel])

  // --- Body classes ---
  useEffect(() => {
    document.body.classList.toggle('a11y-contrast', contrast)
  }, [contrast])

  useEffect(() => {
    document.body.classList.toggle('a11y-underline', underline)
  }, [underline])

  useEffect(() => {
    document.body.classList.toggle('a11y-spacing', spacing)
  }, [spacing])

  // --- Magnifier: zoom on #root, widget stays outside in body portal ---
  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return
    if (magnifier) {
      root.style.transformOrigin = '0 0'
      root.style.transform       = `scale(${MAG_ZOOM})`
      root.style.width           = `${(100 / MAG_ZOOM).toFixed(4)}%`
      root.style.minHeight       = `${(100 / MAG_ZOOM).toFixed(4)}vh`
    } else {
      root.style.transform  = ''
      root.style.width      = ''
      root.style.minHeight  = ''
      setMagPos({ x: -999, y: -999 })
    }
    return () => {
      root.style.transform  = ''
      root.style.width      = ''
      root.style.minHeight  = ''
    }
  }, [magnifier])

  const handleMouseMove = useCallback((e) => {
    setMagPos({ x: e.clientX, y: e.clientY })
  }, [])

  useEffect(() => {
    if (!magnifier) return
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [magnifier, handleMouseMove])

  // --- Reset ---
  const resetAll = () => {
    setFontLevel(0)
    setContrast(false)
    setMagnifier(false)
    setUnderline(false)
    setSpacing(false)
    document.documentElement.style.fontSize = ''
    document.body.classList.remove('a11y-contrast', 'a11y-underline', 'a11y-spacing')
    const root = document.getElementById('root')
    if (root) { root.style.transform = ''; root.style.width = ''; root.style.minHeight = '' }
  }

  const activeCount = [contrast, magnifier, underline, spacing].filter(Boolean).length + fontLevel

  const widget = (
    <>
      {/* Lens indicator that follows cursor when magnifier is on */}
      {magnifier && magPos.x > 0 && (
        <div
          className={styles.magLens}
          style={{ left: magPos.x - MAG_LENS / 2, top: magPos.y - MAG_LENS / 2 }}
          aria-hidden="true"
        />
      )}

      {/* FAB */}
      <button
        className={`${styles.fab} ${open ? styles.fabOpen : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Abrir panel de accesibilidad"
        aria-expanded={open}
        title="Accesibilidad"
      >
        <span className={styles.fabIcon}>
          {/* eye icon */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
            <circle cx="12" cy="12" r="3" />
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          </svg>
        </span>
        {activeCount > 0 && <span className={styles.badge}>{activeCount}</span>}
      </button>

      {/* Panel */}
      {open && (
        <div className={styles.panel} role="dialog" aria-label="Opciones de accesibilidad">
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="12" cy="12" r="3" />
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              </svg>
              Accesibilidad
            </span>
            <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Cerrar">✕</button>
          </div>

          {/* Tamaño de texto */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Tamaño de texto</div>
            <div className={styles.fontRow}>
              <button
                className={styles.fontBtnSm}
                onClick={() => setFontLevel(l => Math.max(0, l - 1))}
                disabled={fontLevel === 0}
                aria-label="Reducir texto"
              >A−</button>
              <div className={styles.fontTrack}>
                {FONT_LEVELS.map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.dot} ${i === fontLevel ? styles.dotActive : ''}`}
                    onClick={() => setFontLevel(i)}
                    aria-label={FONT_LABELS[i]}
                    title={FONT_LABELS[i]}
                  />
                ))}
              </div>
              <button
                className={styles.fontBtnLg}
                onClick={() => setFontLevel(l => Math.min(FONT_LEVELS.length - 1, l + 1))}
                disabled={fontLevel === FONT_LEVELS.length - 1}
                aria-label="Aumentar texto"
              >A+</button>
            </div>
            <div className={styles.fontHint}>{FONT_LABELS[fontLevel]}</div>
          </div>

          {/* Lupa */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13" style={{ marginRight: 5 }}>
                <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Lupa (zoom ×1.5)
            </div>
            <div className={styles.sectionHint}>Amplía toda la pantalla. Mueve el cursor para navegar.</div>
            <Toggle active={magnifier} onToggle={() => setMagnifier(m => !m)} />
          </div>

          {/* Alto contraste */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>◑ Alto contraste</div>
            <Toggle active={contrast} onToggle={() => setContrast(c => !c)} />
          </div>

          {/* Subrayar enlaces */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>🔗 Subrayar enlaces</div>
            <Toggle active={underline} onToggle={() => setUnderline(u => !u)} />
          </div>

          {/* Espaciado */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>☰ Mayor espaciado</div>
            <Toggle active={spacing} onToggle={() => setSpacing(s => !s)} />
          </div>

          <div className={styles.panelFooter}>
            <button className={styles.resetBtn} onClick={resetAll}>↺ Restablecer todo</button>
          </div>
        </div>
      )}
    </>
  )

  return ReactDOM.createPortal(widget, document.body)
}

function Toggle({ active, onToggle }) {
  return (
    <button
      className={`${styles.toggle} ${active ? styles.toggleOn : ''}`}
      onClick={onToggle}
      aria-pressed={active}
    >
      <span className={styles.thumb} />
      <span className={styles.toggleLabel}>{active ? 'Activado' : 'Desactivado'}</span>
    </button>
  )
}
