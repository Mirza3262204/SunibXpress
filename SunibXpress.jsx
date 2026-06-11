import { useState, useEffect, useRef } from "react";

// ── Icon Components ──────────────────────────────────────────────
const Icon = ({ d, size = 22, stroke = "currentColor", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  map: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4M8 2v16M16 6v16",
  history: "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
  profile: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8",
  bus: "M8 6v6M15 6v6M2 12h19.6M18 18h2M4 18H2M18 18a2 2 0 002-2v-4H4v4a2 2 0 002 2h12zM6 18a2 2 0 104 0 2 2 0 00-4 0M14 18a2 2 0 104 0 2 2 0 00-4 0",
  location: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 10a1 1 0 110-2 1 1 0 010 2",
  arrow: "M5 12h14M12 5l7 7-7 7",
  check: "M20 6L9 17l-5-5",
  clock: "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  notification: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  menu: "M3 12h18M3 6h18M3 18h18",
  x: "M18 6L6 18M6 6l12 12",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  wallet: "M21 12V7H5a2 2 0 010-4h14v4M21 12a2 2 0 010 4H5a2 2 0 010 4h14v-4",
  chevron: "M9 18l6-6-6-6",
  plus: "M12 5v14M5 12h14",
};

// ── Data ────────────────────────────────────────────────────────
const routes = [
  // Motor
  { id: 1, name: "Kampus Syahdan → Kampus Anggrek", duration: "10 min", distance: "2.5 km", price: 8000, seats: 1, type: "Motor", icon: "🛵", color: "#D97706", nextDep: "07:00" },
  { id: 2, name: "Kampus Anggrek → Kampus Kijang", duration: "15 min", distance: "4 km", price: 10000, seats: 1, type: "Motor", icon: "🛵", color: "#D97706", nextDep: "07:15" },
  { id: 3, name: "Kampus Kijang → Kampus Syahdan", duration: "20 min", distance: "5.5 km", price: 12000, seats: 1, type: "Motor", icon: "🛵", color: "#D97706", nextDep: "07:30" },
  { id: 4, name: "Kampus Syahdan → Kampus Kijang", duration: "22 min", distance: "6 km", price: 13000, seats: 1, type: "Motor", icon: "🛵", color: "#D97706", nextDep: "08:00" },
  // Mobil
  { id: 5, name: "Kampus Anggrek → Kampus Syahdan", duration: "12 min", distance: "2.5 km", price: 20000, seats: 4, type: "Mobil", icon: "🚗", color: "#1A3C8F", nextDep: "07:00" },
  { id: 6, name: "Kampus Kijang → Kampus Anggrek", duration: "18 min", distance: "4 km", price: 25000, seats: 4, type: "Mobil", icon: "🚗", color: "#1A3C8F", nextDep: "07:20" },
  { id: 7, name: "Kampus Syahdan → Kampus Kijang", duration: "25 min", distance: "6 km", price: 30000, seats: 4, type: "Mobil", icon: "🚗", color: "#1A3C8F", nextDep: "08:00" },
  { id: 8, name: "Kampus Anggrek → Kampus Kijang", duration: "18 min", distance: "4 km", price: 25000, seats: 4, type: "Mobil", icon: "🚗", color: "#1A3C8F", nextDep: "09:00" },
];

const myBookings = [
  { id: "BK001", route: "Kampus Syahdan → Kampus Anggrek", date: "Hari ini", time: "07:00", status: "active", seat: "–", driver: "Pak Andi", plate: "B 3847 FX", progress: 65, type: "Motor" },
  { id: "BK002", route: "Kampus Kijang → Kampus Syahdan", date: "Besok", time: "08:00", status: "upcoming", seat: "2", driver: "Bu Sari", plate: "B 5521 KJ", progress: 0, type: "Mobil" },
  { id: "BK003", route: "Kampus Anggrek → Kampus Kijang", date: "10 Jun", time: "14:00", status: "done", seat: "–", driver: "Pak Bima", plate: "B 2290 AG", progress: 100, type: "Motor" },
];

const formatRupiah = (n) => "Rp " + n.toLocaleString("id-ID");

// ── Sub-components ───────────────────────────────────────────────

const StatusBadge = ({ status }) => {
  const map = {
    active: { label: "Berlangsung", bg: "#d1fae5", color: "#065f46" },
    upcoming: { label: "Terjadwal", bg: "#dbeafe", color: "#1e40af" },
    done: { label: "Selesai", bg: "#f3f4f6", color: "#6b7280" },
  };
  const s = map[status];
  return (
    <span style={{ background: s.bg, color: s.color, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>
      {s.label}
    </span>
  );
};

const LiveTracker = ({ progress, type = "Motor" }) => {
  const stops = ["Berangkat", "Jl. Kebon Jeruk", "Jl. Letjen S. Parman", "Tiba"];
  const activeIdx = Math.floor((progress / 100) * (stops.length - 1));
  const vehicleEmoji = type === "Mobil" ? "🚗" : "🛵";
  return (
    <div style={{ marginTop: 16, padding: "14px 16px", background: "#f0f4ff", borderRadius: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        {stops.map((s, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              background: i <= activeIdx ? "#1A3C8F" : "#e2e8f0",
              color: i <= activeIdx ? "#fff" : "#94a3b8", fontSize: 11, fontWeight: 700,
              transition: "all 0.5s",
            }}>
              {i < activeIdx ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 9, color: i <= activeIdx ? "#1A3C8F" : "#94a3b8", fontWeight: 600, textAlign: "center" }}>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "relative", height: 6, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #1A3C8F, #FFD93D)",
          borderRadius: 99, transition: "width 1s ease",
        }} />
        <div style={{
          position: "absolute", top: -8, left: `calc(${progress}% - 10px)`,
          fontSize: 16, transition: "left 1s ease",
        }}>{vehicleEmoji}</div>
      </div>
      <div style={{ textAlign: "right", marginTop: 8, fontSize: 11, color: "#64748b" }}>
        {progress}% perjalanan selesai
      </div>
    </div>
  );
};

const RouteCard = ({ route, onBook }) => (
  <div onClick={() => onBook(route)} style={{
    background: "#fff", borderRadius: 18, padding: "16px 18px", marginBottom: 12,
    boxShadow: "0 2px 12px rgba(26,60,143,0.08)", cursor: "pointer",
    border: "1.5px solid #e8eeff", transition: "transform 0.15s, box-shadow 0.15s",
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(26,60,143,0.14)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 12px rgba(26,60,143,0.08)"; }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 20 }}>{route.icon}</span>
          <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{route.name}</span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
          <span style={{ fontSize: 12, color: "#64748b" }}>⏱ {route.duration}</span>
          <span style={{ fontSize: 12, color: "#64748b" }}>📍 {route.distance}</span>
          <span style={{ fontSize: 12, color: "#64748b" }}>💺 {route.type === "Motor" ? "1 penumpang" : `${route.seats} penumpang`}</span>
        </div>
        <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ background: route.color + "18", color: route.color, fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>
            {route.type}
          </span>
          <span style={{ fontSize: 11, color: "#64748b" }}>Berangkat {route.nextDep}</span>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontWeight: 800, fontSize: 16, color: "#1A3C8F" }}>{formatRupiah(route.price)}</div>
        <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 8 }}>/ orang</div>
        <button style={{
          background: "#1A3C8F", color: "#fff", border: "none", borderRadius: 10,
          padding: "7px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer",
        }}>Pesan</button>
      </div>
    </div>
  </div>
);

const BookingCard = ({ booking }) => (
  <div style={{
    background: "#fff", borderRadius: 18, padding: "16px 18px", marginBottom: 12,
    boxShadow: "0 2px 12px rgba(26,60,143,0.08)", border: "1.5px solid #e8eeff",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{booking.route}</div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{booking.date} · {booking.time}</div>
      </div>
      <StatusBadge status={booking.status} />
    </div>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <span style={{ background: "#f1f5f9", color: "#475569", fontSize: 11, padding: "4px 10px", borderRadius: 8, fontWeight: 600 }}>
        🎫 Kursi {booking.seat}
      </span>
      <span style={{ background: "#f1f5f9", color: "#475569", fontSize: 11, padding: "4px 10px", borderRadius: 8, fontWeight: 600 }}>
        👤 {booking.driver}
      </span>
      <span style={{ background: "#f1f5f9", color: "#475569", fontSize: 11, padding: "4px 10px", borderRadius: 8, fontWeight: 600 }}>
        🚌 {booking.plate}
      </span>
    </div>
    {booking.status === "active" && <LiveTracker progress={booking.progress} type={booking.type} />}
  </div>
);

// ── Modal Booking ────────────────────────────────────────────────
const BookingModal = ({ route, onClose, onConfirm }) => {
  const [seats, setSeats] = useState(route.type === "Motor" ? 1 : 1);
  const effectiveSeats = route.type === "Motor" ? 1 : seats;
  const [date, setDate] = useState("Hari ini");
  const total = route.price * effectiveSeats;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 999,
      display: "flex", alignItems: "flex-end", justifyContent: "center",
    }}>
      <div style={{
        background: "#fff", borderRadius: "24px 24px 0 0", padding: 24, width: "100%", maxWidth: 440,
        animation: "slideUp 0.3s ease",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1e293b" }}>Pesan Tiket</h2>
          <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: 10, padding: "6px 10px", cursor: "pointer" }}>
            <Icon d={Icons.x} size={18} stroke="#64748b" />
          </button>
        </div>

        <div style={{ background: "#f0f4ff", borderRadius: 14, padding: 14, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: "#1A3C8F", fontSize: 14 }}>{route.icon} {route.name}</div>
          <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>⏱ {route.duration}</span>
            <span style={{ fontSize: 12, color: "#64748b" }}>📍 {route.distance}</span>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 8 }}>Tanggal Keberangkatan</label>
          <div style={{ display: "flex", gap: 8 }}>
            {["Hari ini", "Besok", "Lusa"].map(d => (
              <button key={d} onClick={() => setDate(d)} style={{
                flex: 1, padding: "10px 0", borderRadius: 12, border: "1.5px solid",
                borderColor: date === d ? "#1A3C8F" : "#e2e8f0",
                background: date === d ? "#1A3C8F" : "#fff",
                color: date === d ? "#fff" : "#64748b",
                fontWeight: 700, fontSize: 12, cursor: "pointer",
              }}>{d}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 8 }}>
            Jumlah Penumpang {route.type === "Motor" ? "(maks. 1)" : "(maks. 4)"}
          </label>
          {route.type === "Motor" ? (
            <div style={{ background: "#f0f4ff", borderRadius: 12, padding: "12px 16px", fontSize: 13, color: "#1A3C8F", fontWeight: 600 }}>
              🛵 Motor hanya untuk 1 penumpang
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button onClick={() => setSeats(Math.max(1, seats - 1))} style={{
                width: 40, height: 40, borderRadius: 12, border: "1.5px solid #e2e8f0",
                background: "#f8fafc", fontSize: 20, cursor: "pointer", fontWeight: 700, color: "#1A3C8F",
              }}>−</button>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#1e293b", minWidth: 30, textAlign: "center" }}>{seats}</span>
              <button onClick={() => setSeats(Math.min(route.seats, seats + 1))} style={{
                width: 40, height: 40, borderRadius: 12, border: "1.5px solid #e2e8f0",
                background: "#f8fafc", fontSize: 20, cursor: "pointer", fontWeight: 700, color: "#1A3C8F",
              }}>+</button>
              <span style={{ fontSize: 12, color: "#94a3b8" }}>Maks. {route.seats} orang</span>
            </div>
          )}
        </div>

        <div style={{ borderTop: "1.5px solid #f1f5f9", paddingTop: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>Harga × {effectiveSeats} orang</span>
            <span style={{ color: "#1e293b", fontWeight: 600, fontSize: 13 }}>{formatRupiah(total)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>Biaya layanan</span>
            <span style={{ color: "#1e293b", fontWeight: 600, fontSize: 13 }}>{formatRupiah(2000)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1.5px solid #f1f5f9" }}>
            <span style={{ fontWeight: 800, color: "#1e293b" }}>Total</span>
            <span style={{ fontWeight: 800, color: "#1A3C8F", fontSize: 18 }}>{formatRupiah(total + 2000)}</span>
          </div>
        </div>

        <button onClick={() => onConfirm({ route, seats: effectiveSeats, date, total: total + 2000 })} style={{
          width: "100%", background: "linear-gradient(135deg, #1A3C8F, #2952c9)",
          color: "#fff", border: "none", borderRadius: 16, padding: "16px 0",
          fontWeight: 800, fontSize: 15, cursor: "pointer", letterSpacing: 0.3,
        }}>
          Bayar Sekarang → {formatRupiah(total + 2000)}
        </button>
      </div>
    </div>
  );
};

// ── Success Notification ────────────────────────────────────────
const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 9999,
      background: "#065f46", color: "#fff", padding: "12px 22px", borderRadius: 16,
      fontWeight: 700, fontSize: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      ✅ {msg}
    </div>
  );
};

// ── Pages ────────────────────────────────────────────────────────

const HomePage = ({ onBook }) => {
  const [search, setSearch] = useState("");
  const filtered = routes.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.type.toLowerCase().includes(search.toLowerCase()));
  const [animProg, setAnimProg] = useState(65);

  useEffect(() => {
    const iv = setInterval(() => setAnimProg(p => Math.min(100, p + 0.5)), 2000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ paddingBottom: 90 }}>
      {/* Hero banner */}
      <div style={{
        background: "linear-gradient(135deg, #1A3C8F 0%, #0f2460 100%)",
        padding: "28px 20px 80px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", right: -20, top: -20, width: 160, height: 160, background: "#FFD93D22", borderRadius: "50%" }} />
        <div style={{ position: "absolute", right: 30, top: 60, fontSize: 64, opacity: 0.25 }}>🎓</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, position: "relative" }}>
          <div>
            <div style={{ color: "#FFD93D", fontSize: 12, fontWeight: 700, letterSpacing: 1.5 }}>SELAMAT DATANG</div>
            <div style={{ color: "#fff", fontSize: 22, fontWeight: 900, marginTop: 2 }}>SunibXpress 🚌</div>
          </div>
          <div style={{ background: "#ffffff22", borderRadius: 14, padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <Icon d={Icons.notification} size={18} stroke="#FFD93D" />
            <div style={{ width: 8, height: 8, background: "#FFD93D", borderRadius: "50%", marginTop: -8, marginLeft: -6 }} />
          </div>
        </div>

        {/* Live card */}
        <div style={{
          background: "#fff", borderRadius: 20, padding: "16px 18px", position: "relative",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1A3C8F" }}>🔴 PERJALANAN AKTIF</span>
            <StatusBadge status="active" />
          </div>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", marginBottom: 2 }}>Kampus Syahdan → Kampus Anggrek</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>Pengemudi: Pak Andi · B 3847 FX · 🛵 Motor</div>
          <div style={{ marginTop: 12, position: "relative", height: 6, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ width: `${animProg}%`, height: "100%", background: "linear-gradient(90deg, #1A3C8F, #FFD93D)", borderRadius: 99, transition: "width 1s ease" }} />
            <div style={{ position: "absolute", top: -8, left: `calc(${animProg}% - 10px)`, fontSize: 16, transition: "left 1s ease" }}>🛵</div>
          </div>
          <div style={{ textAlign: "right", marginTop: 6, fontSize: 11, color: "#64748b" }}>{Math.round(animProg)}% sampai tujuan</div>
        </div>
      </div>

      <div style={{ padding: "0 16px", marginTop: -44 }}>
        {/* Quick actions */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          {[
            { icon: "🗺️", label: "Rute Baru" },
            { icon: "⭐", label: "Favorit" },
            { icon: "🎟️", label: "Tiket Saya" },
            { icon: "💳", label: "Saldo" },
          ].map((a, i) => (
            <div key={i} style={{
              flex: 1, background: "#fff", borderRadius: 16, padding: "14px 8px", textAlign: "center",
              boxShadow: "0 2px 12px rgba(26,60,143,0.1)", cursor: "pointer",
            }}>
              <div style={{ fontSize: 22 }}>{a.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#475569", marginTop: 4 }}>{a.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 18 }}>
          <Icon d={Icons.search} size={18} stroke="#94a3b8" />
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d={Icons.search} />
            </svg>
          </div>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Cari rute antar kampus atau jenis kendaraan..."
            style={{
              width: "100%", padding: "13px 16px 13px 44px", border: "1.5px solid #e8eeff",
              borderRadius: 14, fontSize: 14, outline: "none", background: "#fff",
              boxSizing: "border-box", fontFamily: "inherit",
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#1e293b" }}>Rute Tersedia</h3>
          <span style={{ fontSize: 12, color: "#1A3C8F", fontWeight: 600, cursor: "pointer" }}>Lihat Semua →</span>
        </div>

        {filtered.length === 0
          ? <div style={{ textAlign: "center", padding: 40, color: "#94a3b8" }}>Rute tidak ditemukan 🔍</div>
          : filtered.map(r => <RouteCard key={r.id} route={r} onBook={onBook} />)
        }
      </div>
    </div>
  );
};

const BookingsPage = () => (
  <div style={{ padding: "20px 16px 90px" }}>
    <h2 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 900, color: "#1e293b" }}>Pemesanan Saya 🎫</h2>
    {myBookings.map(b => <BookingCard key={b.id} booking={b} />)}
  </div>
);

const ProfilePage = () => {
  const stats = [
    { label: "Total Perjalanan", value: "47", icon: "🛵" },
    { label: "Total Penghematan", value: "Rp 120rb", icon: "💰" },
    { label: "Rating", value: "4.9", icon: "⭐" },
    { label: "Poin Reward", value: "1.240", icon: "🎁" },
  ];
  return (
    <div style={{ padding: "20px 16px 90px" }}>
      <div style={{ background: "linear-gradient(135deg, #1A3C8F, #0f2460)", borderRadius: 24, padding: 24, marginBottom: 20, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, background: "#FFD93D", borderRadius: "50%", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>
          👨‍🎓
        </div>
        <div style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>Budi Santoso</div>
        <div style={{ color: "#FFD93D", fontSize: 13, marginTop: 2 }}>Mahasiswa Teknik Informatika</div>
        <div style={{ color: "#ffffff88", fontSize: 12, marginTop: 2 }}>NIM: 5220411001 · UNIB</div>
        <div style={{ background: "#ffffff22", borderRadius: 20, padding: "6px 16px", display: "inline-block", marginTop: 12 }}>
          <span style={{ color: "#FFD93D", fontSize: 12, fontWeight: 700 }}>✨ Member Mahasiswa Aktif</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 16, padding: 16, boxShadow: "0 2px 12px rgba(26,60,143,0.08)", border: "1.5px solid #e8eeff" }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontWeight: 900, fontSize: 18, color: "#1A3C8F" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(26,60,143,0.08)", border: "1.5px solid #e8eeff" }}>
        {["Edit Profil", "Metode Pembayaran", "Notifikasi", "Riwayat Transaksi", "Pusat Bantuan", "Keluar"].map((item, i) => (
          <div key={i} style={{
            padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center",
            borderBottom: i < 5 ? "1px solid #f1f5f9" : "none", cursor: "pointer",
          }}>
            <span style={{ fontSize: 14, color: item === "Keluar" ? "#ef4444" : "#1e293b", fontWeight: item === "Keluar" ? 700 : 500 }}>{item}</span>
            {item !== "Keluar" && <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2}><path d={Icons.chevron} /></svg>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Main App ─────────────────────────────────────────────────────
export default function SunibXpress() {
  const [tab, setTab] = useState("home");
  const [bookingRoute, setBookingRoute] = useState(null);
  const [toast, setToast] = useState(null);

  const handleConfirm = ({ route, seats, date, total }) => {
    setBookingRoute(null);
    setToast(`Pesanan ${route.name} berhasil! ${formatRupiah(total)}`);
  };

  const navItems = [
    { id: "home", icon: Icons.home, label: "Beranda" },
    { id: "search", icon: Icons.search, label: "Cari Rute" },
    { id: "bookings", icon: Icons.clock, label: "Pesanan" },
    { id: "profile", icon: Icons.profile, label: "Profil" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#F8F9FF", minHeight: "100vh", maxWidth: 440, margin: "0 auto", position: "relative", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 0; }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>

      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      <div style={{ overflowY: "auto", height: "100vh" }}>
        {tab === "home" && <HomePage onBook={setBookingRoute} />}
        {tab === "search" && (
          <div style={{ padding: "20px 16px 90px" }}>
            <h2 style={{ fontSize: 20, fontWeight: 900, color: "#1e293b", marginBottom: 20 }}>Cari Rute 🗺️</h2>
            {routes.map(r => <RouteCard key={r.id} route={r} onBook={setBookingRoute} />)}
          </div>
        )}
        {tab === "bookings" && <BookingsPage />}
        {tab === "profile" && <ProfilePage />}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 440, background: "#fff",
        boxShadow: "0 -4px 24px rgba(26,60,143,0.1)", padding: "8px 0 12px",
        display: "flex", borderTop: "1.5px solid #e8eeff",
      }}>
        {navItems.map(item => {
          const active = tab === item.id;
          return (
            <button key={item.id} onClick={() => setTab(item.id)} style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              background: "none", border: "none", cursor: "pointer", padding: "6px 0",
            }}>
              <div style={{
                width: 44, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                background: active ? "#1A3C8F" : "transparent", borderRadius: 14, transition: "all 0.2s",
              }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={active ? "#fff" : "#94a3b8"} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d={item.icon} />
                </svg>
              </div>
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? "#1A3C8F" : "#94a3b8" }}>{item.label}</span>
            </button>
          );
        })}
      </div>

      {bookingRoute && (
        <BookingModal route={bookingRoute} onClose={() => setBookingRoute(null)} onConfirm={handleConfirm} />
      )}
    </div>
  );
}
