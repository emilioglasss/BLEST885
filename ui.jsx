/* UI primitives: iconos, badges, precios. Exporta a window. */
const { useState, useEffect, useRef } = React;

/* --- formato de precio AR: 80000 -> "80.000" --- */
function fmt(n) {
  return n.toLocaleString("es-AR");
}

/* --- iconos de badges (SVG refinados, no emoji) --- */
function IcoTrophy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h12v3a6 6 0 0 1-12 0V4Z" />
      <path d="M6 5H3.5a2.5 2.5 0 0 0 3 2.4M18 5h2.5a2.5 2.5 0 0 1-3 2.4" />
      <path d="M12 13v4M9 20h6M10 17h4l-.5 3h-3L10 17Z" />
    </svg>
  );
}
function IcoFlame() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c0 3-3 4-3 7a3 3 0 0 0 6 0c0-1-1-2-1-2 2 1 4 3 4 6a6 6 0 1 1-12 0c0-5 6-6 6-11Z" />
    </svg>
  );
}
function IcoBeer() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8Z" />
      <path d="M16 10h2.5A1.5 1.5 0 0 1 20 11.5v4A1.5 1.5 0 0 1 18.5 17H16" />
      <path d="M7 8c0-2 1-3 2.5-3S12 4 12 4s.7-1.5 2.2-1.2C16 3 16 5 15.5 6" />
      <path d="M8.5 12v5M11.5 12v5" />
    </svg>
  );
}
function IcoStar() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2.5l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 8.9l6.1-.8L12 2.5Z" />
    </svg>
  );
}
function IcoMedal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="14" r="6" />
      <path d="M9 3l3 5 3-5M12 11.5l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 13.8l2-.3 1-2Z" />
    </svg>
  );
}
function IcoWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.6-.6-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.4.5c-.1.2-.3.3-.1.6.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.2.1.7-.1 1.4Z" />
    </svg>
  );
}

const BADGE_CFG = {
  premiada: { label: "Premiada", Ico: IcoTrophy },
  pedido: { label: "Más pedido", Ico: IcoFlame },
  maridaje: { label: "Maridaje", Ico: IcoBeer },
  casa: { label: "De la casa", Ico: IcoStar },
  nuevo: { label: "Nuevo", Ico: null },
};

function Badge({ kind }) {
  const c = BADGE_CFG[kind];
  if (!c) return null;
  const Ico = c.Ico;
  return (
    <span className={"badge badge-" + kind}>
      {Ico ? <Ico /> : null}
      {c.label}
    </span>
  );
}

function Badges({ list }) {
  if (!list || !list.length) return null;
  return (
    <span className="rowbadges">
      {list.map((b) => (
        <Badge key={b} kind={b} />
      ))}
    </span>
  );
}

/* --- placeholder visual para image-slot vacío (se ve detrás del slot) --- */
function PhHint({ label }) {
  return (
    <div className="ph-hint" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8a2 2 0 0 1 2-2h2l1.2-1.6a1 1 0 0 1 .8-.4h6a1 1 0 0 1 .8.4L19 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" transform="translate(-1 0)" />
        <circle cx="11" cy="13" r="3.4" />
      </svg>
      <span>{label || "Sumá tu foto"}</span>
    </div>
  );
}

/* --- precio --- */
function Price({ value, size = "md" }) {
  const cls = "price price-" + (size === "lg" ? "lg" : "md");
  if (Array.isArray(value)) {
    return (
      <span className="price-multi">
        {value.map((v, i) => (
          <span className="pp" key={i}>
            <span className="pl">{v.l}</span>
            <span className={cls}>
              <span className="cur">$</span>
              {fmt(v.p)}
            </span>
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className={cls}>
      <span className="cur">$</span>
      {fmt(value)}
    </span>
  );
}

Object.assign(window, {
  fmt, Badge, Badges, Price, PhHint, IcoWhatsapp, IcoMedal,
  IcoTrophy, IcoFlame, IcoBeer, IcoStar,
});
