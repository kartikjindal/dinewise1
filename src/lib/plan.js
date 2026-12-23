/** Opens the "Plan your project" dialog, optionally with a need already picked. */
export function openPlanner(need) {
  window.dispatchEvent(new CustomEvent('dv:plan', { detail: need }))
}

/** Shows one service's demo in the services section. Pair with a link to #services. */
export function showService(id) {
  window.dispatchEvent(new CustomEvent('dv:service', { detail: id }))
}

/** Opens one café's growth dashboard. */
export function showCase(id) {
  window.dispatchEvent(new CustomEvent('dv:case', { detail: id }))
}

/** Selects one of the six launch steps, counted from 0. */
export function showStep(index) {
  window.dispatchEvent(new CustomEvent('dv:step', { detail: index }))
}
