/** Opens the "Plan your project" dialog, optionally with a need already picked. */
export function openPlanner(need) {
  window.dispatchEvent(new CustomEvent('dv:plan', { detail: need }))
}

/** Shows one service's demo in the services section. Pair with a link to #services. */
export function showService(id) {
  window.dispatchEvent(new CustomEvent('dv:service', { detail: id }))
}
