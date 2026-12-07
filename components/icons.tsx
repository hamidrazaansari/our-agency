/** Inline SVG sprite: the sparkle logo, a check mark and an outbound arrow. */
export function SpriteDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="spk" viewBox="0 0 24 24">
        <path d="M12 1c.7 5.6 3.4 8.6 11 11-7.6 2.4-10.3 5.4-11 11-.7-5.6-3.4-8.6-11-11 7.6-2.4 10.3-5.4 11-11z" />
      </symbol>
      <symbol id="chk" viewBox="0 0 12 12">
        <path d="M2 6.4 4.8 9 10 3" />
      </symbol>
      <symbol id="out" viewBox="0 0 24 24">
        <path d="M7 17 17 7M9 7h8v8" />
      </symbol>
    </svg>
  );
}

export function Icon({ id, className }: { id: "spk" | "chk" | "out"; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
