import { useEffect, useState } from 'react'
import { TERMINAL_SCRIPT } from '../data.js'

export default function Terminal() {
  const [lines, setLines] = useState([])
  const [typed, setTyped] = useState('')
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    if (lineIdx >= TERMINAL_SCRIPT.length) return
    const current = TERMINAL_SCRIPT[lineIdx]

    if (current.type === 'cmd') {
      if (charIdx <= current.text.length) {
        const t = setTimeout(() => {
          setTyped(current.text.slice(0, charIdx))
          setCharIdx((c) => c + 1)
        }, 38)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setLines((L) => [...L, { type: 'cmd', text: current.text }])
          setTyped('')
          setCharIdx(0)
          setLineIdx((i) => i + 1)
        }, 260)
        return () => clearTimeout(t)
      }
    } else {
      const t = setTimeout(() => {
        setLines((L) => [...L, current])
        setLineIdx((i) => i + 1)
      }, 340)
      return () => clearTimeout(t)
    }
  }, [lineIdx, charIdx])

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="tdot red"></span>
        <span className="tdot yellow"></span>
        <span className="tdot green"></span>
        <span className="tlabel">gopi@dev — zsh</span>
      </div>
      <div className="terminal-body">
        {lines.map((l, i) => (
          <div className="line" key={i}>
            {l.type === 'cmd' && <span><span className="prompt">$ </span>{l.text}</span>}
            {l.type === 'out' && <span className="out">{l.text}</span>}
            {l.type === 'ok' && <span className="out ok">{l.text}</span>}
          </div>
        ))}
        {lineIdx < TERMINAL_SCRIPT.length && TERMINAL_SCRIPT[lineIdx].type === 'cmd' && (
          <div className="line">
            <span className="prompt">$ </span>{typed}<span className="cursor"></span>
          </div>
        )}
        {lineIdx >= TERMINAL_SCRIPT.length && (
          <div className="line">
            <span className="prompt">$ </span><span className="cursor"></span>
          </div>
        )}
      </div>
    </div>
  )
}
