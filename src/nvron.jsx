import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Natural Infusions – Athisuba Capsules
 * Interactive Landing Page (Single-file React component)
 * ----------------------------------------------------
 * Notes for devs:
 * - TailwindCSS is assumed available in the host app (recommended).
 * - Replace `DEFAULT_LOGO` with your production logo asset.
 * - Hook up the Buy/CTA buttons to your cart/checkout flow.
 * - The 360° viewer can be wired to real frame images (see `bottleFrames`).
 * - Colors follow a brown/beige palette to match Natural Infusions branding.
 */

// Fallback logo (simple SVG data URI). Replace with brand asset.
const DEFAULT_LOGO =
  "data:image/svg+xml;utf8,\
  <svg xmlns='http://www.w3.org/2000/svg' width='220' height='60' viewBox='0 0 220 60'>\
    <rect width='220' height='60' fill='white'/>\
    <text x='8' y='38' font-family='Georgia, serif' font-size='28' fill='%23222222'>Natural</text>\
    <text x='120' y='38' font-family='Helvetica, Arial' font-size='18' fill='%23444444'>INFUSIONS</text>\
  </svg>";

/** Utility: join classNames */
const cx = (...s) => s.filter(Boolean).join(" ");

/** Simple star rating component */
const Stars = ({ n = 5 }) => (
  <div className="flex items-center gap-1" aria-label={`${n} star rating`}>
    {Array.from({ length: n }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 fill-yellow-400 stroke-yellow-500">
        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"/>
      </svg>
    ))}
  </div>
);

/** Simple check icon */
const Check = (props) => (
  <svg viewBox="0 0 24 24" className={cx("h-5 w-5", props.className)} aria-hidden>
    <path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
  </svg>
);

/** Leaf icon */
const Leaf = (props) => (
  <svg viewBox="0 0 24 24" className={cx("h-6 w-6", props.className)} aria-hidden>
    <path fill="currentColor" d="M5 21s5-3 8-6 6-8 6-8-5 0-8 3-6 11-6 11z" />
  </svg>
);

/** Shield icon */
const Shield = (props) => (
  <svg viewBox="0 0 24 24" className={cx("h-6 w-6", props.className)} aria-hidden>
    <path fill="currentColor" d="M12 2 4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5l-8-3z" />
  </svg>
);

/** Rotate icon */
const Rotate = (props) => (
  <svg viewBox="0 0 24 24" className={cx("h-5 w-5", props.className)} aria-hidden>
    <path fill="currentColor" d="M12 6V3L8 7l4 4V8c2.76 0 5 2.24 5 5a5 5 0 1 1-8.66-3.54l-1.42-1.42A7 7 0 1 0 19 13c0-3.87-3.13-7-7-7z"/>
  </svg>
);

/**
 * 360° Viewer placeholder
 * - Drag horizontally or use slider to rotate. If you have frame images, supply them via props.
 */
function Viewer360({ frames, alt = "Athisuba Capsules – 3D" }) {
  const [frame, setFrame] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const total = frames?.length || 36; // fallback virtual frames

  const onDown = (e) => {
    dragging.current = true;
    lastX.current = ("touches" in e ? e.touches[0].clientX : e.clientX) || 0;
  };
  const onMove = (e) => {
    if (!dragging.current) return;
    const x = ("touches" in e ? e.touches[0].clientX : e.clientX) || 0;
    const dx = x - lastX.current;
    lastX.current = x;
    const delta = Math.round(dx / 6); // sensitivity
    if (delta !== 0) setFrame((f) => (f - delta + total) % total);
  };
  const onUp = () => (dragging.current = false);

  useEffect(() => {
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const percent = useMemo(() => Math.round(((frame + 1) / total) * 100), [frame, total]);

  return (
    <div className="w-full">
      <div
        className="relative bg-gradient-to-b from-amber-50 to-stone-100 rounded-3xl border border-stone-200 shadow-inner overflow-hidden select-none"
        style={{ aspectRatio: "16/10" }}
        onMouseDown={onDown}
        onMouseMove={onMove}
        onTouchStart={onDown}
        onTouchMove={onMove}
        role="img"
        aria-label={alt}
      >
        {frames && frames.length > 0 ? (
          <img
            src={frames[frame]}
            alt={alt}
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />
        ) : (
          // Stylish vector mock of a bottle + box, rotated based on frame
          <div
            className="absolute inset-0 grid place-items-center"
            style={{ transform: `rotateY(${(frame / total) * 360}deg)`, transformStyle: "preserve-3d" }}
          >
            <div className="relative w-[220px] h-[320px] [transform:translateZ(0)]">
              {/* Box */}
              <div className="absolute left-0 top-8 w-[120px] h-[200px] rounded-lg shadow-lg"
                   style={{
                     background: "linear-gradient(135deg, #a0744f, #7a5439)",
                     boxShadow: "0 20px 50px rgba(90,60,40,.25)",
                   }}
              >
                <div className="absolute inset-x-0 top-0 h-10 bg-white/10 rounded-t-lg"/>
                <div className="absolute inset-x-3 top-3 h-8 rounded-md bg-white/30"/>
                <div className="absolute inset-x-3 bottom-3 h-24 rounded-md bg-white/15"/>
              </div>
              {/* Bottle */}
              <div className="absolute right-0 top-0 w-[150px] h-[310px]">
                <svg viewBox="0 0 150 310" className="w-full h-full">
                  <defs>
                    <linearGradient id="g1" x1="0" x2="1">
                      <stop offset="0%" stopColor="#f6efe9" />
                      <stop offset="100%" stopColor="#e9e0d7" />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" x2="1">
                      <stop offset="0%" stopColor="#5e412f" />
                      <stop offset="100%" stopColor="#7a5439" />
                    </linearGradient>
                  </defs>
                  {/* cap */}
                  <rect x="38" y="15" width="74" height="28" rx="6" fill="url(#g2)"/>
                  {/* neck */}
                  <rect x="44" y="40" width="62" height="24" rx="12" fill="#c7b6a6"/>
                  {/* body */}
                  <rect x="22" y="62" width="106" height="210" rx="32" fill="url(#g1)" stroke="#e2d7cd"/>
                  {/* label */}
                  <rect x="30" y="115" width="90" height="110" rx="14" fill="#fff" stroke="#eae3db"/>
                  <text x="75" y="155" textAnchor="middle" fontFamily="Georgia, serif" fontSize="16" fill="#7a5439">Athisuba</text>
                  <text x="75" y="178" textAnchor="middle" fontFamily="Helvetica, Arial" fontSize="10" fill="#a0744f">Bone & Joint Care</text>
                  <text x="75" y="205" textAnchor="middle" fontFamily="Arial" fontSize="9" fill="#7a7a7a">Shilajit • Ashwagandha</text>
                  <text x="75" y="218" textAnchor="middle" fontFamily="Arial" fontSize="9" fill="#7a7a7a">Shallaki • Nirgundi • Hadjod</text>
                </svg>
              </div>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.05)_100%)]"/>

        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl bg-white/80 px-3 py-2 text-stone-700 backdrop-blur">
          <Rotate className="text-amber-900"/>
          <span className="text-sm">Drag left/right to rotate • {percent}%</span>
          <input
            className="ml-auto w-40 accent-amber-900"
            type="range" min={0} max={total - 1} value={frame}
            onChange={(e) => setFrame(Number(e.target.value))}
            aria-label="Rotate product"
          />
        </div>
      </div>
    </div>
  );
}

/** Ingredient card */
function Ingredient({ name, benefit, img }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-50 text-amber-900">
          <Leaf />
        </div>
        <div>
          <h4 className="text-stone-800 text-base font-semibold">{name}</h4>
          <p className="text-stone-600 text-sm">{benefit}</p>
        </div>
      </div>
      {img && (
        <img src={img} alt={name} className="absolute -right-8 -top-8 h-24 w-24 opacity-10 transition group-hover:opacity-20"/>
      )}
    </div>
  );
}

/** FAQ Item */
function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <button onClick={() => setOpen((s) => !s)} className="flex w-full items-center justify-between text-left">
        <span className="text-stone-800 font-semibold">{q}</span>
        <span className={cx("ml-6 inline-flex h-6 w-6 items-center justify-center rounded-full border", open ? "rotate-45" : "")}>+</span>
      </button>
      {open && <p className="mt-3 text-stone-600">{a}</p>}
    </div>
  );
}

/** Testimonial card */
function Testimonial({ name, role, text }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <Stars n={5} />
      <p className="mt-3 text-stone-700">“{text}”</p>
      <div className="mt-4 text-sm text-stone-500">— {name}{role ? `, ${role}` : ""}</div>
    </div>
  );
}

/** Sticky CTA */
function StickyCTA({ onBuy }) {
  return (
    <div className="fixed inset-x-0 bottom-3 z-50 mx-auto w-[min(1060px,92%)]">
      <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/90 p-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <Shield className="text-amber-900"/>
          <p className="text-sm text-stone-800"><b>Athisuba Capsules</b> – Bone & Joint Care | <span className="text-stone-600">Shilajit • Ashwagandha • Shallaki • Nirgundi • Hadjod</span></p>
        </div>
        <button onClick={onBuy} className="rounded-xl bg-amber-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-amber-800">Buy Now</button>
      </div>
    </div>
  );
}

export default function NaturalInfusionsAthisubaPage() {
  // Configuration (replace with real assets/links)
  const logoUrl = DEFAULT_LOGO; // replace with your /assets/logo.svg or CDN url
  const productUrl = "#checkout"; // replace with real checkout URL

  const bottleFrames = null; // array of 360 frame image URLs if available

  const onBuy = () => {
    // Hook this to your analytics + checkout
    window?.dispatchEvent(new CustomEvent("athisuba:buy"));
    if (productUrl && productUrl !== "#checkout") {
      window.location.href = productUrl;
    } else {
      alert("✅ Buy Now clicked. Hook this to your checkout URL.");
    }
  };

  // Simple carousel (auto-advance)
  const testimonials = [
    {
      name: "Priya R.",
      role: "Yoga Instructor",
      text: "My knee stiffness improved within weeks. Feels gentle and natural.",
    },
    {
      name: "Karthik S.",
      role: "Runner",
      text: "Mobility is back on my morning runs. Big fan of the clean formula.",
    },
    {
      name: "Dr. Meera V.",
      role: "Ayurvedic Practitioner",
      text: "Balanced actives for bones & joints. I recommend it to my patients.",
    },
  ];
  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIndex((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-800 [--brand:#7a5439] [--brand-900:#4e3629] [--brand-50:#f6efe9]">
      {/* Top bar / navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-[min(1160px,94%)] items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoUrl} alt="Natural Infusions" className="h-8 w-auto"/>
          </a>
          <nav className="hidden gap-6 md:flex">
            <a href="#benefits" className="text-sm hover:text-[var(--brand)]">Benefits</a>
            <a href="#ingredients" className="text-sm hover:text-[var(--brand)]">Ingredients</a>
            <a href="#science" className="text-sm hover:text-[var(--brand)]">Quality</a>
            <a href="#faq" className="text-sm hover:text-[var(--brand)]">FAQ</a>
          </nav>
          <button onClick={onBuy} className="rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[var(--brand-900)]">Buy Now</button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--brand-50),_transparent_65%)]"/>
        <div className="mx-auto grid w-[min(1160px,94%)] grid-cols-1 items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs text-amber-900">
              <Leaf/> 100% Ayurvedic • Premium
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-stone-900 md:text-5xl">
              Strengthen Your Bones. Support Your Joints. <span className="text-[var(--brand)]">Naturally.</span>
            </h1>
            <p className="mt-4 max-w-prose text-stone-600">
              <b>Athisuba Capsules</b> combine <i>Shilajit, Ashwagandha, Shallaki, Nirgundi</i>, and <i>Hadjod</i> to promote
              bone strength, ease stiffness, and improve everyday mobility.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={onBuy} className="rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-900/20 hover:bg-[var(--brand-900)]">
                Shop Athisuba Capsules
              </button>
              <a href="#benefits" className="rounded-xl border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">
                Learn More
              </a>
            </div>
            {/* Social proof */}
            <div className="mt-6 flex items-center gap-3 text-sm text-stone-600">
              <Stars n={5}/> Trusted by wellness seekers & clinicians
            </div>
          </div>
          <div className="relative">
            <Viewer360 frames={bottleFrames} />
          </div>
        </div>
      </section>

      {/* USPs */}
      <section id="benefits" className="bg-gradient-to-b from-white to-[var(--brand-50)] py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">Why <span className="text-[var(--brand)]">Athisuba</span> for Bone & Joint Care?</h2>
          <p className="mt-2 max-w-prose text-stone-600">A balanced, natural formula to support strong bones and flexible joints, every day.</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[{
              t: "Supports Bone Strength",
              d: "Hadjod traditionally supports bone healing and integrity.",
            },{
              t: "Eases Joint Stiffness",
              d: "Shallaki and Nirgundi are known for soothing discomfort.",
            },{
              t: "Daily Vitality",
              d: "Shilajit and Ashwagandha help with stamina and resilience.",
            },{
              t: "Clean & Natural",
              d: "Ayurvedic actives, crafted for quality and consistency.",
            }].map((c, i) => (
              <div key={i} className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-amber-50 text-amber-900"><Shield/></div>
                  <h3 className="text-base font-semibold text-stone-800">{c.t}</h3>
                </div>
                <p className="mt-2 text-sm text-stone-600">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section id="ingredients" className="py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">Key Ingredients</h2>
          <p className="mt-2 max-w-prose text-stone-600">Each capsule blends five well-regarded Ayurvedic botanicals to holistically support bone and joint wellbeing.</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Ingredient name="Shilajit" benefit="Strength & vitality support"/>
            <Ingredient name="Ashwagandha" benefit="Adaptogenic stress balance"/>
            <Ingredient name="Shallaki (Boswellia)" benefit="Anti-inflammatory joint support"/>
            <Ingredient name="Nirgundi" benefit="Relieves muscle stiffness"/>
            <Ingredient name="Hadjod" benefit="Traditionally supports bone healing"/>
            <div className="rounded-2xl border border-dashed border-stone-300 p-5 text-stone-500">
              Add high-res ingredient images for extra polish.
            </div>
          </div>
        </div>
      </section>

      {/* Science / Quality */}
      <section id="science" className="bg-[var(--brand-50)] py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">Quality You Can Trust</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {["FSSAI-Compliant Manufacturing","ISO 22000/9001-aligned Quality Systems","Batch-level Testing & Traceability"].map((line, i) => (
              <div key={i} className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-5">
                <Check className="text-emerald-600"/>
                <p className="text-sm text-stone-700">{line}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-stone-700">
            <b>Note:</b> Nutraceuticals support wellness but are not intended to diagnose, treat, cure, or prevent any disease. Consult a healthcare professional if pregnant, nursing, or on medication.
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">How to Use</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {t: "Dosage", d: "1–2 capsules daily after meals, or as directed by a physician."},
              {t: "Hydration", d: "Drink sufficient water through the day to support joint health."},
              {t: "Consistency", d: "Use for at least 6–8 weeks for best results."},
            ].map((x, i) => (
              <div key={i} className="rounded-2xl border border-stone-200 bg-white p-5">
                <h4 className="font-semibold text-stone-800">{x.t}</h4>
                <p className="mt-1 text-sm text-stone-600">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-white to-[var(--brand-50)] py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">What Customers Say</h2>
          <div className="relative mt-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <div key={i} className={cx("transition", tIndex === i ? "opacity-100" : "opacity-50 md:opacity-100") }>
                  <Testimonial {...t} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12">
        <div className="mx-auto w-[min(1160px,94%)]">
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            <FAQ q="Is Athisuba safe for daily use?" a="Yes, it is formulated with Ayurvedic ingredients and can be taken daily. If you have a medical condition, consult a healthcare professional."/>
            <FAQ q="How long until I notice results?" a="Most users feel benefits within 2–4 weeks. Consistency and an active lifestyle help maximize outcomes."/>
            <FAQ q="Is it vegetarian?" a="Capsule shell is typically vegetarian. Verify on the final pack before launch and update here accordingly."/>
            <FAQ q="Does it interact with medications?" a="If you are on prescription medication, please consult your doctor before use."/>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="mx-auto grid w-[min(1160px,94%)] grid-cols-1 items-center gap-8 rounded-3xl bg-[var(--brand-50)] p-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Take the First Step Toward Stronger Bones</h2>
            <p className="mt-2 max-w-prose text-stone-600">Bring comfort and confidence back into movement—with a clean, natural formula you can trust.</p>
            <div className="mt-6 flex items-center gap-3">
              <button onClick={onBuy} className="rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[var(--brand-900)]">Buy Now</button>
              <a href="#ingredients" className="rounded-xl border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">See Ingredients</a>
            </div>
          </div>
          <div>
            <Viewer360 frames={bottleFrames} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-10">
        <div className="mx-auto flex w-[min(1160px,94%)] flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="Natural Infusions" className="h-6 w-auto"/>
            <span className="text-sm text-stone-500">© {new Date().getFullYear()} Natural Infusions. All rights reserved.</span>
          </div>
          <div className="flex gap-5 text-sm text-stone-600">
            <a href="#" className="hover:text-[var(--brand)]">Privacy</a>
            <a href="#" className="hover:text-[var(--brand)]">Refunds</a>
            <a href="#" className="hover:text-[var(--brand)]">Contact</a>
          </div>
        </div>
      </footer>

      {/* Sticky CTA */}
      <StickyCTA onBuy={onBuy} />

      {/* Product Schema (fill with real values before launch) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: 'Athisuba Capsules',
        brand: { '@type': 'Brand', name: 'Natural Infusions' },
        category: 'Bone & Joint Care Supplement',
        description: 'A natural bone & joint care formula with Shilajit, Ashwagandha, Shallaki, Nirgundi & Hadjod.',
        offers: {
          '@type': 'Offer',
          url: productUrl,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '128' },
      }) }} />
    </div>
  );
}
