// The rules behind the MultiView demo, kept apart from React so they are easy to test.

export const sources = [
  { id: 'flight', name: 'Flight simulator', reason: 'its cable was unplugged' },
  { id: 'seethrough', name: 'SeeThrough', reason: 'its cable was unplugged' },
  { id: 'onyva', name: 'Onyva', reason: 'its cable was unplugged' },
  { id: 'netdns', name: 'net-dns fix', reason: 'its cable was unplugged' },
]

export const layouts = {
  '2x2': { label: '2 × 2', count: 4 },
  '2x1': { label: '2 × 1', count: 2 },
  pip: { label: 'Picture in picture', count: 2 },
}

export const initialState = { layout: '2x2', lost: [] }

export function reducer(state, action) {
  switch (action.type) {
    case 'layout':
      return layouts[action.layout] ? { ...state, layout: action.layout } : state
    case 'unplug':
      return state.lost.includes(action.id) ? state : { ...state, lost: [...state.lost, action.id] }
    case 'plug':
      return { ...state, lost: state.lost.filter((id) => id !== action.id) }
    default:
      return state
  }
}

export function visibleSources(state) {
  return sources
    .slice(0, layouts[state.layout].count)
    .map((source) => ({ ...source, connected: !state.lost.includes(source.id) }))
}

// One source failing never hides the others. The message says which one, and why.
export function statusMessage(state) {
  const shown = visibleSources(state)
  const lost = shown.filter((s) => !s.connected)
  const up = shown.length - lost.length
  if (lost.length === 0) return `All ${shown.length} sources are connected.`
  const names = lost.map((s) => s.name).join(' and ')
  const what = lost.length === 1 ? `${names} was lost because ${lost[0].reason}.` : `${lost.length} sources were lost: ${lost.map((s) => s.name).join(', ')}.`
  if (up === 0) return `${what} Plug one back in.`
  return `${what} The other ${up === 1 ? 'one keeps' : `${up} keep`} playing.`
}
