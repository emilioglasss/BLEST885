/* App: ensambla la carta, maneja nav pegajosa, carrito y Tweaks. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/ {
  palette: "wood",
  fontDisplay: "serif",
  density: "spacious",
  photo: "grande",
  badges: "completos",
} /*EDITMODE-END*/;

const DISPLAY_FONTS = {
  serif: '"Cormorant Garamond", Georgia, serif',
  condensada: '"Barlow Condensed", sans-serif',
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const cart = useCart();
  const [sheet, setSheet] = useState(false);
  const [active, setActive] = useState("estrellas");
  const [solid, setSolid] = useState(false);
  const navScrollRef = useRef(null);

  const navItems = [
    { id: "estrellas", label: "Estrellas" },
    ...window.BLEST.sections.map((s) => ({ id: s.id, label: s.label })),
    { id: "tenedorlibre", label: "Tenedor Libre" },
  ];

  const NAV_OFFSET = 66;

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // scroll spy + navbar solid
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const onScroll = () => {
      setSolid(window.scrollY > window.innerHeight * 0.7);
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= NAV_OFFSET + 30) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // mantener el chip activo a la vista
  useEffect(() => {
    const cont = navScrollRef.current;
    if (!cont) return;
    const chip = cont.querySelector(".nav-chip.active");
    if (chip) {
      const target = chip.offsetLeft - cont.clientWidth / 2 + chip.clientWidth / 2;
      cont.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }
  }, [active]);

  const cls = [
    "carta",
    "pal-" + t.palette,
    t.density === "compact" ? "den-compact" : "",
    t.photo === "media" ? "photo-media" : "",
    t.badges === "sutiles" ? "badges-subtle" : t.badges === "ocultos" ? "badges-off" : "",
  ].filter(Boolean).join(" ");

  const cartaStyle = { "--font-display": DISPLAY_FONTS[t.fontDisplay] };

  const onAdd = cart.add;
  const inCart = cart.inCart;

  return (
    <div className="page">
      <div className={cls} style={cartaStyle}>
        <Hero logo={null} />
        <Story />
        <StarsSection onAdd={onAdd} inCart={inCart} />

        <NavBar
          ref={navScrollRef}
          items={navItems}
          active={active}
          onNav={goTo}
          solid={solid}
        />

        {window.BLEST.sections.map((sec, i) => (
          <React.Fragment key={sec.id}>
            <MenuSection sec={sec} onAdd={onAdd} inCart={inCart} />
            {sec.id === "tapas" ? <TenedorLibre /> : null}
          </React.Fragment>
        ))}

        <Footer />
      </div>

      <CartFab count={cart.count} total={cart.total} onOpen={() => setSheet(true)} />
      {sheet ? <CartSheet cart={cart} onClose={() => setSheet(false)} /> : null}

      <TweaksPanel>
        <TweakSection label="Estética" />
        <TweakRadio
          label="Paleta"
          value={t.palette}
          options={["wood", "steel", "ember"]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakRadio
          label="Display"
          value={t.fontDisplay}
          options={["serif", "condensada"]}
          onChange={(v) => setTweak("fontDisplay", v)}
        />
        <TweakSection label="Composición" />
        <TweakRadio
          label="Densidad"
          value={t.density}
          options={["spacious", "compact"]}
          onChange={(v) => setTweak("density", v)}
        />
        <TweakRadio
          label="Foto"
          value={t.photo}
          options={["grande", "media"]}
          onChange={(v) => setTweak("photo", v)}
        />
        <TweakSection label="Psicología de menú" />
        <TweakSelect
          label="Badges"
          value={t.badges}
          options={["completos", "sutiles", "ocultos"]}
          onChange={(v) => setTweak("badges", v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
