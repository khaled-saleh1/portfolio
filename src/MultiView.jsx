import { useReducer, useState } from 'react'
import { initialState, layouts, reducer, statusMessage, visibleSources } from './multiview.js'
import { scenes } from './Scenes.jsx'

function LayoutIcon({ kind }) {
  return (
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true">
      {kind === '2x2' && <path d="M1 1h10v6H1zM13 1h10v6H13zM1 9h10v6H1zM13 9h10v6H13z" />}
      {kind === '2x1' && <path d="M1 4h10v8H1zM13 4h10v8H13z" />}
      {kind === 'pip' && <path fillRule="evenodd" d="M1 1h22v14H1zM13 8v5h8V8z" />}
    </svg>
  )
}

export default function MultiView() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [paused, setPaused] = useState(false)

  return (
    <div className="mv">
      <div className={`mv-screen mv-${state.layout}${paused ? ' is-paused' : ''}`}>
        {visibleSources(state).map((source) => {
          const Scene = scenes[source.id]
          return (
            <div key={source.id} className={`mv-tile mv-tile-${source.id}${source.connected ? '' : ' is-lost'}`}>
              {source.connected ? (
                <Scene />
              ) : (
                <p className="mv-lost">
                  <strong>{source.name} was lost</strong>
                  <span>Its cable was unplugged.</span>
                </p>
              )}
              <button
                type="button"
                className="mv-plug"
                onClick={() => dispatch({ type: source.connected ? 'unplug' : 'plug', id: source.id })}
              >
                {source.connected ? 'Unplug' : 'Plug back in'}
                <span className="sr-only"> {source.name}</span>
              </button>
            </div>
          )
        })}
      </div>

      <div className="mv-controls">
        <div role="group" aria-label="Screen layout" className="mv-layouts">
          {Object.entries(layouts).map(([key, layout]) => (
            <button
              key={key}
              type="button"
              aria-pressed={state.layout === key}
              onClick={() => dispatch({ type: 'layout', layout: key })}
            >
              <LayoutIcon kind={key} />
              {layout.label}
            </button>
          ))}
        </div>
        <button type="button" className="mv-pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <p className="mv-status" role="status">{statusMessage(state)}</p>
    </div>
  )
}
