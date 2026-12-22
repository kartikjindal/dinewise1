/** Opens the "Plan your project" dialog, optionally with a need already picked. */
export function openPlanner(need) {
  window.dispatchEvent(new CustomEvent('dv:plan', { detail: need }))
}
