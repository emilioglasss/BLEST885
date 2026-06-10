/* Secciones presentacionales. Exporta a window. */

/* ---------------- HERO ---------------- */
function Hero({ logo }) {
  return (
    <header className="hero">
      <div className="hero-ph"><PhHint label="Sumá la foto de tu salón" /></div>
      <image-slot id="blest-hero" shape="rect" placeholder="Foto ambiente · barra de cervecería, luz cálida"></image-slot>
      <div className="scrim"></div>
      <div className="topbar">
        {logo ? (
          <img className="hero-logo-img" src={logo} alt="Blest" />
        ) : (
          <div className="brand-lockup">
            <span className="name">Blest</span>
            <span className="sub">Cervecería Artesanal</span>
          </div>
        )}
        <div className="estab">
          Esquel<br />Chubut · AR
        </div>
      </div>
      <div className="body">
        <span className="eyebrow">Desde 1989</span>
        <h1>
          <span className="l">En el corazón</span>
          <span className="l">de la <em>Patagonia</em></span>
        </h1>
        <p className="lede">
          Más de tres décadas elaborando cerveza premiada al pie de la cordillera. Cocina de montaña, fuego lento y la mesa siempre llena.
        </p>
        <div className="social">
          <span className="stars">★★★★★</span>
          <span>4,5</span>
          <span className="count">· 2.063 reseñas</span>
        </div>
        <div className="scrollcue">
          Descubrí la carta
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
        </div>
      </div>
    </header>
  );
}

/* ---------------- STORY ---------------- */
function Story() {
  return (
    <section className="story">
      <div className="rule"><span className="diamond"></span></div>
      <p>
        En 1989 nació <span className="hl">Pilsen</span>, nuestra primera cerveza. Hoy Blest es un ritual cervecero de la Patagonia: maltas, fuego y montaña en cada mesa.
      </p>
      <div className="meta">
        <div className="stat"><span className="num">1989</span><span className="lbl">Año uno</span></div>
        <div className="stat"><span className="num">14</span><span className="lbl">Cervezas</span></div>
        <div className="stat"><span className="num">3</span><span className="lbl">Premios int.</span></div>
      </div>
    </section>
  );
}

/* ---------------- STAR CARDS ---------------- */
function StarCard({ s, onAdd, inCart }) {
  const key = "star-" + s.id;
  const cartInfo = Array.isArray(s.price) ? { p: s.price[0].p, opt: s.price[0].l } : { p: s.price, opt: null };
  return (
    <article className="star-card">
      <div className="frame"></div>
      <div className="photo">
        <image-slot id={s.slot} shape="rect" placeholder={s.ph}></image-slot>
        <PhHint label={s.name} />
        <div className="grad"></div>
        <div className="badges"><Badges list={s.badges} /></div>
      </div>
      <div className="info">
        <div className="tag">{s.tag}</div>
        <h3>{s.name}</h3>
        <p className="story-txt">{s.story}</p>
        <div className="pairing">
          <span className="lab">Marida con</span>
          {s.pair.map((p) => (
            <span className="chip" key={p}><IcoBeer />{p}</span>
          ))}
        </div>
        <div className="footer">
          <div>
            <div className="serves">{s.serves}</div>
            <div style={{ marginTop: 6 }}><Price value={s.price} size="lg" /></div>
          </div>
          <button
            className={"add-btn" + (inCart(key) ? " in" : "")}
            onClick={() => onAdd({ key, name: s.name, price: cartInfo.p, opt: cartInfo.opt })}
            aria-label={"Agregar " + s.name}
          >
            {inCart(key) ? "✓" : "+"}
          </button>
        </div>
      </div>
    </article>
  );
}

function StarsSection({ onAdd, inCart }) {
  return (
    <section className="stars-wrap" id="estrellas">
      <div className="section-head">
        <div className="maestro-seal"><IcoMedal /> Recomendados del Maestro Cervecero</div>
        <h2 className="serif">Las Experiencias Blest</h2>
      </div>
      {window.BLEST.stars.map((s) => (
        <StarCard key={s.id} s={s} onAdd={onAdd} inCart={inCart} />
      ))}
    </section>
  );
}

/* ---------------- BEER ---------------- */
function BeerCard({ b, onAdd, inCart }) {
  const key = "beer-" + b.name;
  const cartInfo = { p: b.price[0].p, opt: b.price[0].l };
  const premiada = b.badges.includes("premiada");
  return (
    <article className={"beer-card" + (premiada ? " featured" : "")}>
      {b.award ? <div className="award-rib">{b.award}</div> : null}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
        <h4>{b.name}</h4>
      </div>
      <p className="desc">{b.desc}</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {b.badges.filter((x) => x !== "premiada").map((x) => <Badge key={x} kind={x} />)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 2 }}>
        <Price value={b.price} size="md" />
        <button
          className={"add-btn" + (inCart(key) ? " in" : "")}
          onClick={() => onAdd({ key, name: b.name + " (" + cartInfo.opt + ")", price: cartInfo.p, opt: null })}
          aria-label={"Agregar " + b.name}
        >
          {inCart(key) ? "✓" : "+"}
        </button>
      </div>
    </article>
  );
}

function ExtraRow({ e, onAdd, inCart }) {
  const key = "x-" + e.name;
  return (
    <div className="extra-row">
      <div>
        <div className="x-name serif">{e.name}</div>
        <div className="x-desc">{e.desc}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Price value={e.price} size="md" />
        <button className={"add-btn" + (inCart(key) ? " in" : "")} onClick={() => onAdd({ key, name: e.name, price: e.price, opt: null })}>{inCart(key) ? "✓" : "+"}</button>
      </div>
    </div>
  );
}

/* ---------------- ROW (text-forward) ---------------- */
function DishRow({ d, onAdd, inCart }) {
  const key = "d-" + d.name;
  const cartInfo = Array.isArray(d.price) ? { p: d.price[0].p, opt: d.price[0].l } : { p: d.price, opt: null };
  return (
    <div className="row">
      <div className="main">
        <div className="nameline">
          <h4>{d.name}</h4>
        </div>
        {d.desc ? <p className="desc">{d.desc}</p> : null}
        <Badges list={d.badges} />
      </div>
      <div className="pricecol">
        <Price value={d.price} size="md" />
        <button
          className={"add-btn" + (inCart(key) ? " in" : "")}
          onClick={() => onAdd({ key, name: d.name, price: cartInfo.p, opt: cartInfo.opt })}
          aria-label={"Agregar " + d.name}
        >
          {inCart(key) ? "✓" : "+"}
        </button>
      </div>
    </div>
  );
}

/* ---------------- CARD (con foto) ---------------- */
function DishCard({ d, sid, onAdd, inCart }) {
  const key = "d-" + d.name;
  const slot = "ph-" + sid + "-" + d.name.replace(/[^a-z0-9]/gi, "").toLowerCase();
  const cartInfo = Array.isArray(d.price) ? { p: d.price[0].p, opt: d.price[0].l } : { p: d.price, opt: null };
  return (
    <article className="dish-card">
      <div className="photo">
        <image-slot id={slot} shape="rect" placeholder={d.name}></image-slot>
        <PhHint label={d.name} />
        <div className="badges"><Badges list={d.badges} /></div>
      </div>
      <div className="info">
        <div className="nameline">
          <h4>{d.name}</h4>
          <Price value={d.price} size="md" />
        </div>
        {d.desc ? <p className="desc">{d.desc}</p> : null}
        <div className="cardfoot">
          <span className="serves" style={{ fontFamily: "var(--font-label)", textTransform: "uppercase", letterSpacing: "0.14em", fontSize: 10, color: "var(--muted-2)" }}>
            Cocina Blest
          </span>
          <button
            className={"add-btn" + (inCart(key) ? " in" : "")}
            onClick={() => onAdd({ key, name: d.name, price: cartInfo.p, opt: cartInfo.opt })}
            aria-label={"Agregar " + d.name}
          >
            {inCart(key) ? "✓" : "+"}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------------- SECTION ---------------- */
function MenuSection({ sec, onAdd, inCart }) {
  return (
    <section className="section" id={sec.id} data-screen-label={sec.label}>
      <div className="section-head">
        <span className="section-kicker">{sec.kicker}</span>
        <h2 className="serif">{sec.label}</h2>
      </div>

      {sec.layout === "beer" ? (
        <div>
          <div className="beer-grid">
            {sec.items.map((b) => <BeerCard key={b.name} b={b} onAdd={onAdd} inCart={inCart} />)}
          </div>
          {sec.extras ? (
            <div className="extras">
              {sec.extras.map((e) => <ExtraRow key={e.name} e={e} onAdd={onAdd} inCart={inCart} />)}
            </div>
          ) : null}
        </div>
      ) : sec.layout === "card" ? (
        <div className="items">
          {sec.items.map((d) => <DishCard key={d.name} d={d} sid={sec.id} onAdd={onAdd} inCart={inCart} />)}
        </div>
      ) : (
        <div className="items">
          {sec.items.map((d) => <DishRow key={d.name} d={d} onAdd={onAdd} inCart={inCart} />)}
        </div>
      )}
    </section>
  );
}

/* ---------------- TENEDOR LIBRE ---------------- */
function TenedorLibre() {
  return (
    <section className="tl-banner" id="tenedorlibre">
      <span className="eyebrow">Experiencia Blest</span>
      <h3 className="serif">Tenedor Libre</h3>
      <p>Salad bar fresco, pastas caseras, pizzetas al molde, carnes y pollo — servido sin límite, directo a tu mesa.</p>
      <div className="days">Lunes · Martes · Miércoles · al mediodía</div>
    </section>
  );
}

/* ---------------- NAV ---------------- */
const NavBar = React.forwardRef(function NavBar({ items, active, onNav, solid }, ref) {
  return (
    <nav className={"navbar" + (solid ? " solid" : "")}>
      <div className="nav-scroll" ref={ref}>
        {items.map((it) => (
          <button
            key={it.id}
            className={"nav-chip" + (active === it.id ? " active" : "")}
            onClick={() => onNav(it.id)}
          >
            {it.label}
          </button>
        ))}
      </div>
    </nav>
  );
});

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="foot">
      <div className="rule" style={{ maxWidth: 200, margin: "0 auto 22px" }}><span className="diamond"></span></div>
      <div className="fname serif">Blest Esquel</div>
      <div className="addr">Av. Alvear 1025 · Esquel, Chubut<br />Patagonia, Argentina</div>
      <div className="links">
        <a href="https://instagram.com/blestesquel" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://facebook.com/blestesquel" target="_blank" rel="noreferrer">Facebook</a>
        <a href="https://wa.me/5492945642234" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Hero, Story, StarsSection, MenuSection, TenedorLibre, NavBar, Footer,
});
