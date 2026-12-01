/**
 * Cursor-tracking violet spotlight layer.
 * Place inside a `relative group` container that calls `onMouseMove={updateSpotlight}`.
 */
export default function SpotlightOverlay({ variant = 'row' }) {
  const gradient =
    variant === 'circle'
      ? 'radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.22), transparent 65%)'
      : 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.14), transparent 72%)'

  const visibility =
    variant === 'circle'
      ? 'opacity-0 group-hover/img:opacity-100 mix-blend-screen'
      : 'opacity-0 group-hover:opacity-100'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-200 ${visibility}`}
      style={{ background: gradient }}
    />
  )
}
