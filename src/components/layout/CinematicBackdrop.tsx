/**
 * Fixed, full-screen backdrop for inner pages: a dark "screening room" with a
 * soft projector glow from above, a vignette, and fine film grain. Pure CSS,
 * so there is no image to download.
 */
export function CinematicBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      {/* Projector beam: cool blue-grey light falling from the top centre. */}
      <div className="absolute -top-[20vh] left-1/2 h-[90vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(194_208_219/0.16),rgb(194_208_219/0.05)_35%,transparent_70%)]" />

      {/* Faint bounce light low on the left, like light spilling off a screen. */}
      <div className="absolute -bottom-[30vh] -left-[20vw] h-[70vh] w-[70vw] bg-[radial-gradient(circle,rgb(255_255_255/0.04),transparent_65%)]" />

      {/* Vignette pulls the edges into black. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(8_8_8/0.85)_100%)]" />

      {/* Film grain. */}
      <div className="film-grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}
