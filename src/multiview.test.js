import { describe, expect, it } from 'vitest'
import { initialState, reducer, statusMessage, visibleSources } from './multiview.js'

const unplug = (state, id) => reducer(state, { type: 'unplug', id })

describe('MultiView demo', () => {
  it('shows four sources in 2x2 and two in the other layouts', () => {
    expect(visibleSources(initialState)).toHaveLength(4)
    expect(visibleSources(reducer(initialState, { type: 'layout', layout: 'pip' }))).toHaveLength(2)
  })

  it('keeps the other sources connected when one is lost', () => {
    const shown = visibleSources(unplug(initialState, 'flight'))
    expect(shown.filter((s) => s.connected).map((s) => s.id)).toEqual(['seethrough', 'onyva', 'netdns'])
  })

  it('names the lost source and the reason', () => {
    expect(statusMessage(unplug(initialState, 'onyva'))).toBe(
      'Onyva was lost because its cable was unplugged. The other 3 keep playing.',
    )
  })

  it('remembers a lost source when the layout changes', () => {
    const state = reducer(unplug(initialState, 'flight'), { type: 'layout', layout: '2x1' })
    expect(visibleSources(state)[0].connected).toBe(false)
  })

  it('reconnects a source and ignores unknown layouts', () => {
    const back = reducer(unplug(initialState, 'flight'), { type: 'plug', id: 'flight' })
    expect(statusMessage(back)).toBe('All 4 sources are connected.')
    expect(reducer(initialState, { type: 'layout', layout: '9x9' })).toBe(initialState)
  })
})
