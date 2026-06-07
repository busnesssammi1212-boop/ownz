import { useState, useRef } from "react";

const ADMIN_PASSWORD = "67";

const INITIAL_SITE = {
  name: "Digital Hub",
  tagline: "Premium digital products for creators & developers",
  primaryColor: "#6C3EE8",
  accentColor: "#F59E0B",
  heroTitle: "Unlock Your Creative Potential",
  heroSubtitle: "Discover thousands of premium templates, icons, fonts, and tools",
  currency: "USD",
  footerText: "© 2025 Digital Hub. All rights reserved.",
};

const INITIAL_PRODUCTS = [
  { id: 1, name: "Pro UI Kit", category: "UI Kits", price: 49, originalPrice: 79, image: "🎨", customIcon: null, description: "500+ components for Figma & React. Dark/light mode. Fully responsive.", rating: 4.8, sales: 1240, featured: true, tags: ["figma", "react", "components"] },
  { id: 2, name: "Icon Pack Ultra", category: "Icons", price: 19, originalPrice: 29, image: "⚡", customIcon: null, description: "3000+ hand-crafted SVG icons in multiple styles. Free updates forever.", rating: 4.9, sales: 3410, featured: true, tags: ["svg", "icons", "design"] },
  { id: 3, name: "Landing Page Bundle", category: "Templates", price: 89, originalPrice: 149, image: "🚀", customIcon: null, description: "20 stunning landing page templates. HTML, React & Next.js versions included.", rating: 4.7, sales: 890, featured: false, tags: ["html", "nextjs", "landing"] },
  { id: 4, name: "Font Collection", category: "Fonts", price: 29, originalPrice: 49, image: "✍️", customIcon: null, description: "45 premium display & body fonts. Commercial license included.", rating: 4.6, sales: 2100, featured: false, tags: ["fonts", "typography", "commercial"] },
  { id: 5, name: "Dashboard Pro", category: "UI Kits", price: 69, originalPrice: 99, image: "📊", customIcon: null, description: "Admin dashboard template with 80+ pages. React + Tailwind CSS.", rating: 4.9, sales: 670, featured: true, tags: ["dashboard", "admin", "tailwind"] },
  { id: 6, name: "Motion Graphics Pack", category: "Templates", price: 39, originalPrice: 59, image: "🎬", customIcon: null, description: "100+ After Effects & Lottie animations for your projects.", rating: 4.5, sales: 450, featured: false, tags: ["animation", "lottie", "motion"] },
  { id: 7, name: "E-Commerce Kit", category: "Templates", price: 99, originalPrice: 159, image: "🛒", customIcon: null, description: "Complete e-commerce UI with cart, checkout, and product pages.", rating: 4.8, sales: 320, featured: false, tags: ["ecommerce", "shop", "checkout"] },
  { id: 8, name: "3D Asset Library", category: "3D Assets", price: 59, originalPrice: 89, image: "🧊", customIcon: null, description: "500+ 3D illustrations and assets. Blender, OBJ, and PNG formats.", rating: 4.7, sales: 780, featured: true, tags: ["3d", "blender", "illustrations"] },
];

const CATEGORIES = ["All", "UI Kits", "Icons", "Templates", "Fonts", "3D Assets"];
const CATEGORY_COLORS = { "UI Kits": "#6C3EE8", "Icons": "#F59E0B", "Templates": "#10B981", "Fonts": "#EF4444", "3D Assets": "#3B82F6" };

const lbl = { display: "block", fontWeight: 600, fontSize: 12, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" };
const inp = { width: "100%", padding: "10px 12px", border: "1.5px solid #e8e0ff", borderRadius: 10, fontSize: 14, color: "#1a1040", background: "#fafafa", boxSizing: "border-box", outline: "none", fontFamily: "inherit" };

// ── Admin Password Gate ──────────────────────────────────────────────────────
function AdminLogin({ onSuccess }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const tryLogin = () => {
    if (pw === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPw("");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f4ff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`}</style>
      <div style={{
        background: "#fff", borderRadius: 24, padding: "48px 40px", width: 360,
        boxShadow: "0 20px 60px rgba(108,62,232,0.18)", border: "1px solid #f0eeff",
        animation: shake ? "shake 0.4s ease" : "none",
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🔐</div>
          <div style={{ fontWeight: 900, fontSize: 22, color: "#1a1040", letterSpacing: "-0.02em" }}>Admin Access</div>
          <div style={{ color: "#888", fontSize: 14, marginTop: 6 }}>Enter your password to continue</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={lbl}>Password</label>
          <input
            style={{ ...inp, border: error ? "1.5px solid #EF4444" : "1.5px solid #e8e0ff", letterSpacing: "0.2em", fontSize: 18, textAlign: "center" }}
            type="password"
            value={pw}
            onChange={e => { setPw(e.target.value); setError(false); }}
            onKeyDown={e => e.key === "Enter" && tryLogin()}
            placeholder="••••••"
            autoFocus
          />
          {error && <div style={{ color: "#EF4444", fontSize: 12, marginTop: 6, textAlign: "center", fontWeight: 600 }}>❌ Incorrect password. Try again.</div>}
        </div>
        <button onClick={tryLogin} style={{
          width: "100%", padding: "13px", background: "#6C3EE8", border: "none",
          borderRadius: 12, color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer",
          boxShadow: "0 4px 16px rgba(108,62,232,0.35)", marginTop: 4,
        }}>Unlock Admin Panel →</button>
        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#bbb" }}>Digital Hub · Admin Portal</div>
      </div>
    </div>
  );
}

// ── Product Image Display ────────────────────────────────────────────────────
function ProductImage({ product, size = 56 }) {
  if (product.customIcon) {
    return <img src={product.customIcon} alt={product.name} style={{ width: size, height: size, objectFit: "cover", borderRadius: 8 }} />;
  }
  return <span style={{ fontSize: size }}>{product.image}</span>;
}

// ── Icon Uploader Component ──────────────────────────────────────────────────
function IconUploader({ value, onUpload, onClear }) {
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onUpload(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
      {value ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src={value} alt="Custom icon" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 10, border: "2px solid #6C3EE8" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <button onClick={() => fileRef.current.click()} style={{ padding: "5px 14px", background: "#f0eeff", border: "none", borderRadius: 8, color: "#6C3EE8", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>Change</button>
            <button onClick={onClear} style={{ padding: "5px 14px", background: "#fee2e2", border: "none", borderRadius: 8, color: "#EF4444", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>Remove</button>
          </div>
          <span style={{ fontSize: 12, color: "#888" }}>Custom icon uploaded</span>
        </div>
      ) : (
        <div
          onClick={() => fileRef.current.click()}
          style={{
            border: "2px dashed #c4b5fd", borderRadius: 12, padding: "18px",
            textAlign: "center", cursor: "pointer", background: "#faf8ff",
            transition: "border-color 0.2s, background 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#6C3EE8"; e.currentTarget.style.background = "#f0eeff"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#c4b5fd"; e.currentTarget.style.background = "#faf8ff"; }}
        >
          <div style={{ fontSize: 28, marginBottom: 6 }}>🖼️</div>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#6C3EE8" }}>Upload Custom Icon</div>
          <div style={{ fontSize: 11, color: "#aaa", marginTop: 3 }}>PNG, JPG, SVG — replaces emoji icon</div>
        </div>
      )}
    </div>
  );
}

// ── Stars ────────────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span style={{ fontSize: 12, color: "#F59E0B", letterSpacing: 1 }}>
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
      <span style={{ color: "#888", marginLeft: 4, fontSize: 11 }}>{rating}</span>
    </span>
  );
}

function Badge({ children, color = "#6C3EE8" }) {
  return (
    <span style={{ background: color + "18", color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, border: `1px solid ${color}30`, textTransform: "uppercase", letterSpacing: "0.05em" }}>{children}</span>
  );
}

// ── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, onAddToCart, inCart }) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <div style={{ background: "#fff", border: "1px solid #f0eeff", borderRadius: 16, overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer", boxShadow: "0 2px 12px rgba(108,62,232,0.06)", display: "flex", flexDirection: "column" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(108,62,232,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(108,62,232,0.06)"; }}>
      <div style={{ background: "linear-gradient(135deg, #f8f4ff 0%, #fef3e2 100%)", height: 140, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        {product.customIcon
          ? <img src={product.customIcon} alt={product.name} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }} />
          : <span style={{ fontSize: 56 }}>{product.image}</span>
        }
        {product.featured && <span style={{ position: "absolute", top: 10, left: 10, background: "#6C3EE8", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, letterSpacing: "0.06em", textTransform: "uppercase" }}>Featured</span>}
        {discount > 0 && <span style={{ position: "absolute", top: 10, right: 10, background: "#EF4444", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>-{discount}%</span>}
      </div>
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Badge color={CATEGORY_COLORS[product.category] || "#6C3EE8"}>{product.category}</Badge>
          <Stars rating={product.rating} />
        </div>
        <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1040" }}>{product.name}</div>
        <div style={{ fontSize: 12.5, color: "#666", lineHeight: 1.5, flex: 1 }}>{product.description}</div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 2 }}>
          {product.tags.map(t => <span key={t} style={{ fontSize: 10, background: "#f5f5f5", color: "#888", padding: "2px 7px", borderRadius: 10 }}>#{t}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
          <div>
            <span style={{ fontWeight: 800, fontSize: 20, color: "#6C3EE8" }}>${product.price}</span>
            {product.originalPrice > product.price && <span style={{ fontSize: 13, color: "#bbb", textDecoration: "line-through", marginLeft: 6 }}>${product.originalPrice}</span>}
          </div>
          <span style={{ fontSize: 11, color: "#aaa" }}>{product.sales.toLocaleString()} sales</span>
        </div>
        <button onClick={() => onAddToCart(product)} style={{ marginTop: 4, padding: "10px", borderRadius: 10, border: "none", background: inCart ? "#10B981" : "#6C3EE8", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "background 0.2s" }}>
          {inCart ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

// ── Cart Drawer ───────────────────────────────────────────────────────────────
function Cart({ cart, setCart, onClose }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex", justifyContent: "flex-end" }} onClick={onClose}>
      <div style={{ background: "#fff", width: 380, height: "100%", overflowY: "auto", padding: 28, boxShadow: "-8px 0 40px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ fontWeight: 800, fontSize: 20, color: "#1a1040" }}>🛒 Cart ({cart.reduce((s, i) => s + i.qty, 0)})</div>
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>
        {cart.length === 0 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#aaa", gap: 12 }}>
            <div style={{ fontSize: 48 }}>🛒</div><div>Your cart is empty</div>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f5f5f5" }}>
                  <div style={{ width: 48, height: 48, background: "#f8f4ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                    {item.customIcon ? <img src={item.customIcon} alt="" style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6 }} /> : <span style={{ fontSize: 28 }}>{item.image}</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1040" }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>${item.price} × {item.qty}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button onClick={() => setCart(c => c.map(i => i.id === item.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))} style={{ border: "1px solid #e5e5e5", background: "#fff", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>−</button>
                    <span style={{ fontSize: 13, fontWeight: 600, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => setCart(c => c.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))} style={{ border: "1px solid #e5e5e5", background: "#fff", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>+</button>
                    <button onClick={() => setCart(c => c.filter(i => i.id !== item.id))} style={{ border: "none", background: "#fee2e2", color: "#EF4444", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 12 }}>✕</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "2px solid #f0eeff", paddingTop: 20, marginTop: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#1a1040" }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 22, color: "#6C3EE8" }}>${total}</span>
              </div>
              <button style={{ width: "100%", padding: "14px", background: "#6C3EE8", color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>Checkout →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Admin Product Modal (with custom icon upload) ────────────────────────────
function AdminProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(product || { name: "", category: "UI Kits", price: 0, originalPrice: 0, image: "🎨", customIcon: null, description: "", rating: 4.5, sales: 0, featured: false, tags: [] });
  const [tagInput, setTagInput] = useState("");
  const emojis = ["🎨", "⚡", "🚀", "✍️", "📊", "🎬", "🛒", "🧊", "🎯", "💎", "🌈", "🔥", "💡", "🎁", "📱"];
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 20, padding: 32, width: 580, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(108,62,232,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ fontWeight: 800, fontSize: 20, color: "#1a1040" }}>{product ? "✏️ Edit Product" : "➕ Add Product"}</div>
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={lbl}>Product Name</label>
            <input style={inp} value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Pro UI Kit" />
          </div>
          <div>
            <label style={lbl}>Category</label>
            <select style={inp} value={form.category} onChange={e => set("category", e.target.value)}>
              {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>Emoji Icon (fallback)</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, padding: "6px 0" }}>
              {emojis.map(e => (
                <button key={e} onClick={() => set("image", e)} style={{ fontSize: 20, background: form.image === e && !form.customIcon ? "#f0eeff" : "#f9f9f9", border: form.image === e && !form.customIcon ? "2px solid #6C3EE8" : "2px solid transparent", borderRadius: 8, padding: "4px 5px", cursor: "pointer" }}>{e}</button>
              ))}
            </div>
          </div>

          {/* Custom Icon Upload — full width */}
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={lbl}>Custom Icon Image <span style={{ color: "#6C3EE8", textTransform: "none", fontWeight: 400, fontSize: 11 }}>(overrides emoji)</span></label>
            <IconUploader value={form.customIcon} onUpload={v => set("customIcon", v)} onClear={() => set("customIcon", null)} />
          </div>

          <div>
            <label style={lbl}>Price ($)</label>
            <input style={inp} type="number" value={form.price} onChange={e => set("price", +e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Original Price ($)</label>
            <input style={inp} type="number" value={form.originalPrice} onChange={e => set("originalPrice", +e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Rating (0–5)</label>
            <input style={inp} type="number" min="0" max="5" step="0.1" value={form.rating} onChange={e => set("rating", +e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Sales Count</label>
            <input style={inp} type="number" value={form.sales} onChange={e => set("sales", +e.target.value)} />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={lbl}>Description</label>
            <textarea style={{ ...inp, height: 76, resize: "vertical" }} value={form.description} onChange={e => set("description", e.target.value)} />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={lbl}>Tags (Enter to add)</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
              {form.tags.map(t => (
                <span key={t} style={{ background: "#f0eeff", color: "#6C3EE8", fontSize: 12, padding: "3px 10px", borderRadius: 20, display: "flex", alignItems: "center", gap: 4 }}>
                  #{t}<button onClick={() => set("tags", form.tags.filter(x => x !== t))} style={{ background: "none", border: "none", cursor: "pointer", color: "#999", fontSize: 14 }}>×</button>
                </span>
              ))}
            </div>
            <input style={inp} value={tagInput} onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && tagInput.trim()) { set("tags", [...form.tags, tagInput.trim().toLowerCase()]); setTagInput(""); } }}
              placeholder="e.g. figma, react (press Enter)" />
          </div>
          <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" id="featured" checked={form.featured} onChange={e => set("featured", e.target.checked)} style={{ width: 18, height: 18, accentColor: "#6C3EE8" }} />
            <label htmlFor="featured" style={{ fontWeight: 600, color: "#1a1040", cursor: "pointer" }}>Mark as Featured</label>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "12px", background: "#f5f5f5", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", color: "#666" }}>Cancel</button>
          <button onClick={() => onSave({ ...form, id: form.id || Date.now() })} style={{ flex: 2, padding: "12px", background: "#6C3EE8", border: "none", borderRadius: 10, fontWeight: 800, color: "#fff", cursor: "pointer", fontSize: 15 }}>Save Product</button>
        </div>
      </div>
    </div>
  );
}

// ── Site Settings ─────────────────────────────────────────────────────────────
function SiteSettingsPanel({ site, setSite }) {
  const [form, setForm] = useState(site);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 22, color: "#1a1040", marginBottom: 24 }}>🌐 Site Settings</div>
      <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #f0eeff", boxShadow: "0 2px 12px rgba(108,62,232,0.06)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ gridColumn: "1 / -1" }}><label style={lbl}>Site Name</label><input style={inp} value={form.name} onChange={e => set("name", e.target.value)} /></div>
          <div style={{ gridColumn: "1 / -1" }}><label style={lbl}>Tagline</label><input style={inp} value={form.tagline} onChange={e => set("tagline", e.target.value)} /></div>
          <div style={{ gridColumn: "1 / -1" }}><label style={lbl}>Hero Title</label><input style={inp} value={form.heroTitle} onChange={e => set("heroTitle", e.target.value)} /></div>
          <div style={{ gridColumn: "1 / -1" }}><label style={lbl}>Hero Subtitle</label><textarea style={{ ...inp, height: 72, resize: "vertical" }} value={form.heroSubtitle} onChange={e => set("heroSubtitle", e.target.value)} /></div>
          <div>
            <label style={lbl}>Primary Color</label>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input type="color" value={form.primaryColor} onChange={e => set("primaryColor", e.target.value)} style={{ width: 48, height: 40, border: "none", borderRadius: 8, cursor: "pointer" }} />
              <input style={{ ...inp, flex: 1 }} value={form.primaryColor} onChange={e => set("primaryColor", e.target.value)} />
            </div>
          </div>
          <div>
            <label style={lbl}>Accent Color</label>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input type="color" value={form.accentColor} onChange={e => set("accentColor", e.target.value)} style={{ width: 48, height: 40, border: "none", borderRadius: 8, cursor: "pointer" }} />
              <input style={{ ...inp, flex: 1 }} value={form.accentColor} onChange={e => set("accentColor", e.target.value)} />
            </div>
          </div>
          <div><label style={lbl}>Currency</label><select style={inp} value={form.currency} onChange={e => set("currency", e.target.value)}>{["USD", "EUR", "GBP", "BDT"].map(c => <option key={c}>{c}</option>)}</select></div>
          <div style={{ gridColumn: "1 / -1" }}><label style={lbl}>Footer Text</label><input style={inp} value={form.footerText} onChange={e => set("footerText", e.target.value)} /></div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button onClick={() => setForm(INITIAL_SITE)} style={{ padding: "11px 20px", background: "#f5f5f5", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", color: "#666" }}>Reset</button>
          <button onClick={() => setSite(form)} style={{ flex: 1, padding: "12px", background: "#6C3EE8", border: "none", borderRadius: 10, fontWeight: 800, color: "#fff", cursor: "pointer", fontSize: 15 }}>💾 Save Settings</button>
        </div>
        <div style={{ marginTop: 20, padding: 16, background: "#f8f4ff", borderRadius: 12, border: "1px solid #e8d8ff" }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#6C3EE8", marginBottom: 8 }}>Preview</div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ width: 32, height: 32, background: form.primaryColor, borderRadius: 8 }}></div>
            <div style={{ width: 32, height: 32, background: form.accentColor, borderRadius: 8 }}></div>
            <div>
              <div style={{ fontWeight: 800, color: form.primaryColor, fontSize: 16 }}>{form.name}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{form.tagline}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Admin Panel ───────────────────────────────────────────────────────────────
function AdminPanel({ products, setProducts, site, setSite, onExit }) {
  const [tab, setTab] = useState("products");
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (prod) => {
    if (products.find(p => p.id === prod.id)) { setProducts(ps => ps.map(p => p.id === prod.id ? prod : p)); showToast("✅ Product updated!"); }
    else { setProducts(ps => [...ps, prod]); showToast("✅ Product added!"); }
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) { setProducts(ps => ps.filter(p => p.id !== id)); showToast("🗑️ Product deleted"); }
  };

  const tabs = [{ id: "products", label: "📦 Products" }, { id: "site", label: "🌐 Site Settings" }, { id: "analytics", label: "📊 Analytics" }];

  return (
    <div style={{ minHeight: "100vh", background: "#f8f4ff", fontFamily: "system-ui, sans-serif" }}>
      {toast && <div style={{ position: "fixed", top: 24, right: 24, background: "#1a1040", color: "#fff", padding: "12px 20px", borderRadius: 12, fontWeight: 600, fontSize: 14, zIndex: 9999, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>{toast}</div>}
      {(modal === "add" || (modal && modal.id)) && <AdminProductModal product={modal === "add" ? null : modal} onSave={handleSave} onClose={() => setModal(null)} />}

      <div style={{ background: "#1a1040", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div style={{ fontWeight: 900, fontSize: 18, color: "#fff" }}>
          <span style={{ color: "#c4b5fd" }}>Digital Hub</span>
          <span style={{ marginLeft: 10, background: "#6C3EE8", fontSize: 11, padding: "2px 8px", borderRadius: 20, color: "#fff", fontWeight: 600 }}>Admin</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {tabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "6px 16px", borderRadius: 8, border: "none", background: tab === t.id ? "#6C3EE8" : "transparent", color: tab === t.id ? "#fff" : "#c4b5fd", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>{t.label}</button>)}
        </div>
        <button onClick={onExit} style={{ padding: "7px 16px", background: "transparent", border: "1.5px solid #c4b5fd40", borderRadius: 8, color: "#c4b5fd", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>← Back to Store</button>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
        {tab === "products" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 22, color: "#1a1040" }}>📦 Product Management</div>
                <div style={{ color: "#888", fontSize: 14, marginTop: 2 }}>{products.length} products total</div>
              </div>
              <button onClick={() => setModal("add")} style={{ padding: "10px 22px", background: "#6C3EE8", border: "none", borderRadius: 10, color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: "0 4px 14px rgba(108,62,232,0.35)" }}>+ Add Product</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {[{ label: "Total Products", value: products.length, icon: "📦", color: "#6C3EE8" }, { label: "Total Sales", value: products.reduce((s, p) => s + p.sales, 0).toLocaleString(), icon: "🛒", color: "#10B981" }, { label: "Featured", value: products.filter(p => p.featured).length, icon: "⭐", color: "#F59E0B" }, { label: "Categories", value: new Set(products.map(p => p.category)).size, icon: "🏷️", color: "#EF4444" }].map(m => (
                <div key={m.label} style={{ background: "#fff", borderRadius: 14, padding: "18px 20px", border: "1px solid #f0eeff", boxShadow: "0 2px 8px rgba(108,62,232,0.05)" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{m.icon}</div>
                  <div style={{ fontWeight: 800, fontSize: 26, color: m.color }}>{m.value}</div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{m.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #f0eeff", overflow: "hidden", boxShadow: "0 2px 12px rgba(108,62,232,0.06)" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #f5f5f5" }}>
                <input style={{ ...inp, maxWidth: 300 }} value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search products..." />
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#faf9ff" }}>
                    {["Product", "Category", "Price", "Rating", "Sales", "Featured", "Actions"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #f5f5f5" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} style={{ borderBottom: "1px solid #f9f9f9" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#faf9ff"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 38, height: 38, background: "#f8f4ff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                            {p.customIcon ? <img src={p.customIcon} alt="" style={{ width: 34, height: 34, objectFit: "cover", borderRadius: 6 }} /> : <span style={{ fontSize: 22 }}>{p.image}</span>}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1040" }}>{p.name}</div>
                            <div style={{ fontSize: 11, color: "#bbb" }}>{p.tags.join(", ")}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px" }}><Badge color={CATEGORY_COLORS[p.category] || "#6C3EE8"}>{p.category}</Badge></td>
                      <td style={{ padding: "12px 16px" }}><span style={{ fontWeight: 800, color: "#6C3EE8" }}>${p.price}</span><span style={{ fontSize: 11, color: "#bbb", textDecoration: "line-through", marginLeft: 6 }}>${p.originalPrice}</span></td>
                      <td style={{ padding: "12px 16px" }}><Stars rating={p.rating} /></td>
                      <td style={{ padding: "12px 16px", fontWeight: 600, color: "#444", fontSize: 13 }}>{p.sales.toLocaleString()}</td>
                      <td style={{ padding: "12px 16px", fontSize: 18 }}>{p.featured ? "⭐" : "—"}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button onClick={() => setModal(p)} style={{ padding: "6px 12px", background: "#f0eeff", border: "none", borderRadius: 8, color: "#6C3EE8", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>✏️ Edit</button>
                          <button onClick={() => handleDelete(p.id)} style={{ padding: "6px 12px", background: "#fee2e2", border: "none", borderRadius: 8, color: "#EF4444", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {tab === "site" && <SiteSettingsPanel site={site} setSite={(s) => { setSite(s); showToast("✅ Site settings saved!"); }} />}
        {tab === "analytics" && (
          <div>
            <div style={{ fontWeight: 800, fontSize: 22, color: "#1a1040", marginBottom: 24 }}>📊 Analytics Overview</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #f0eeff" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1040", marginBottom: 16 }}>📈 Top Products by Sales</div>
                {[...products].sort((a, b) => b.sales - a.sales).slice(0, 5).map((p, i) => (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#e8d8ff", width: 24 }}>#{i + 1}</div>
                    <div style={{ width: 28, height: 28, background: "#f8f4ff", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                      {p.customIcon ? <img src={p.customIcon} alt="" style={{ width: 24, height: 24, objectFit: "cover" }} /> : <span style={{ fontSize: 18 }}>{p.image}</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: "#1a1040" }}>{p.name}</div>
                      <div style={{ height: 6, background: "#f0eeff", borderRadius: 10, marginTop: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", background: "#6C3EE8", borderRadius: 10, width: `${Math.round(p.sales / [...products].sort((a,b)=>b.sales-a.sales)[0].sales * 100)}%` }}></div>
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, color: "#6C3EE8", fontSize: 13 }}>{p.sales.toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #f0eeff" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1040", marginBottom: 16 }}>🏷️ Sales by Category</div>
                {CATEGORIES.filter(c => c !== "All").map(cat => {
                  const catSales = products.filter(p => p.category === cat).reduce((s, p) => s + p.sales, 0);
                  const total = products.reduce((s, p) => s + p.sales, 0);
                  const pct = total ? Math.round(catSales / total * 100) : 0;
                  return (
                    <div key={cat} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: CATEGORY_COLORS[cat] || "#888", flexShrink: 0 }}></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1040" }}>{cat}</span>
                          <span style={{ fontSize: 12, color: "#888" }}>{pct}%</span>
                        </div>
                        <div style={{ height: 6, background: "#f5f5f5", borderRadius: 10, overflow: "hidden" }}>
                          <div style={{ height: "100%", background: CATEGORY_COLORS[cat] || "#888", borderRadius: 10, width: `${pct}%` }}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [site, setSite] = useState(INITIAL_SITE);
  const [view, setView] = useState("store"); // "store" | "adminLogin" | "admin"
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 2000); };

  const addToCart = (product) => {
    setCart(c => {
      const existing = c.find(i => i.id === product.id);
      if (existing) return c.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { ...product, qty: 1 }];
    });
    showToast(`🛒 ${product.name} added!`);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  let filtered = products.filter(p => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  if (sort === "featured") filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  else if (sort === "price_asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "price_desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sort === "popular") filtered = [...filtered].sort((a, b) => b.sales - a.sales);

  if (view === "adminLogin") return <AdminLogin onSuccess={() => setView("admin")} />;
  if (view === "admin") return <AdminPanel products={products} setProducts={setProducts} site={site} setSite={setSite} onExit={() => setView("store")} />;

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", minHeight: "100vh", background: "#f9f7ff" }}>
      {toastMsg && <div style={{ position: "fixed", top: 20, right: 20, background: "#1a1040", color: "#fff", padding: "12px 20px", borderRadius: 12, fontWeight: 600, fontSize: 14, zIndex: 9999, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>{toastMsg}</div>}
      {cartOpen && <Cart cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} />}

      <nav style={{ background: "#fff", borderBottom: "1px solid #f0eeff", padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(108,62,232,0.06)" }}>
        <div style={{ fontWeight: 900, fontSize: 22, color: site.primaryColor, letterSpacing: "-0.03em" }}>
          {site.name} <span style={{ color: site.accentColor }}>●</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setView("adminLogin")} style={{ padding: "8px 16px", background: "#f0eeff", border: "none", borderRadius: 10, color: site.primaryColor, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>⚙️ Admin</button>
          <button onClick={() => setCartOpen(true)} style={{ padding: "8px 18px", background: site.primaryColor, border: "none", borderRadius: 10, color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: `0 4px 14px ${site.primaryColor}50` }}>
            🛒 Cart{cartCount > 0 && <span style={{ background: "#EF4444", color: "#fff", fontSize: 10, fontWeight: 800, padding: "1px 6px", borderRadius: 20, marginLeft: 8 }}>{cartCount}</span>}
          </button>
        </div>
      </nav>

      <div style={{ background: `linear-gradient(135deg, ${site.primaryColor}08 0%, ${site.accentColor}08 100%)`, borderBottom: `1px solid ${site.primaryColor}15`, padding: "60px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 400, height: 400, background: `${site.primaryColor}08`, borderRadius: "50%" }}></div>
        <div style={{ position: "relative" }}>
          <div style={{ display: "inline-block", background: `${site.primaryColor}12`, color: site.primaryColor, fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 20, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 16, border: `1px solid ${site.primaryColor}25` }}>{site.tagline}</div>
          <h1 style={{ fontSize: 48, fontWeight: 900, color: "#1a1040", margin: "0 0 16px", lineHeight: 1.15, letterSpacing: "-0.03em" }}>{site.heroTitle}</h1>
          <p style={{ fontSize: 18, color: "#666", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.6 }}>{site.heroSubtitle}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[{ label: `${products.length}+ Products`, icon: "📦" }, { label: `${products.reduce((s, p) => s + p.sales, 0).toLocaleString()} Sales`, icon: "🛒" }, { label: "Instant Download", icon: "⚡" }, { label: "Commercial License", icon: "✅" }].map(s => (
              <div key={s.label} style={{ background: "#fff", border: `1px solid ${site.primaryColor}20`, borderRadius: 20, padding: "6px 16px", fontSize: 13, fontWeight: 600, color: "#555", display: "flex", alignItems: "center", gap: 6 }}>
                <span>{s.icon}</span>{s.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderBottom: "1px solid #f0eeff", padding: "16px 40px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", position: "sticky", top: 64, zIndex: 90 }}>
        <input style={{ ...inp, maxWidth: 260, flex: "0 0 auto" }} value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search products..." />
        <div style={{ display: "flex", gap: 8, flex: 1, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => <button key={c} onClick={() => setCategory(c)} style={{ padding: "7px 16px", borderRadius: 20, border: "none", background: category === c ? site.primaryColor : "#f5f5f5", color: category === c ? "#fff" : "#555", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{c}</button>)}
        </div>
        <select style={{ ...inp, width: "auto", flexShrink: 0 }} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="popular">Most Popular</option>
          <option value="rating">Top Rated</option>
          <option value="price_asc">Price: Low→High</option>
          <option value="price_desc">Price: High→Low</option>
        </select>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 40px" }}>
        <div style={{ fontSize: 14, color: "#888", marginBottom: 20 }}>
          Showing <strong style={{ color: "#1a1040" }}>{filtered.length}</strong> products
          {category !== "All" && <span> in <strong style={{ color: site.primaryColor }}>{category}</strong></span>}
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#aaa" }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#666" }}>No products found</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} inCart={cart.some(i => i.id === p.id)} />)}
          </div>
        )}
      </div>

      <footer style={{ background: "#1a1040", color: "#c4b5fd", textAlign: "center", padding: "32px 40px", marginTop: 48, fontSize: 13 }}>
        <div style={{ fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 8 }}>{site.name} <span style={{ color: site.accentColor }}>●</span></div>
        <div style={{ color: "#8878aa" }}>{site.footerText}</div>
      </footer>
    </div>
  );
}
