/**
 * Updates --mx and --my CSS custom properties on the hovered container
 * so the radial spotlight highlight follows the cursor without React re-renders.
 */
export function updateSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}
