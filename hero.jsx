/* ═══════════════════════════════════════════
   hero.jsx — React Hero Component
   Monta en #react-hero
   ═══════════════════════════════════════════ */

const { useState, useEffect, useRef } = React;

// ─── Notas musicales flotantes ───────────────
const MusicNote = ({ style, symbol }) => (
  <span
    style={{
      position: 'absolute',
      fontSize: style.size,
      color: style.color,
      top: style.top,
      left: style.left,
      opacity: 0,
      animation: `floatNote ${style.dur}s ${style.delay}s ease-in-out infinite`,
      userSelect: 'none',
      pointerEvents: 'none',
      fontFamily: 'serif',
    }}
  >
    {symbol}
  </span>
);

const NOTES = ['♩', '♪', '♫', '♬', '𝄞', '♭', '♮'];
const COLORS = ['#D34E24', '#38726C', '#F2C4A8', '#C8DDD9', '#563F1B'];

function generateNotes(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    symbol: NOTES[i % NOTES.length],
    style: {
      size: `${1 + Math.random() * 1.8}rem`,
      color: COLORS[i % COLORS.length],
      top: `${5 + Math.random() * 85}%`,
      left: `${2 + Math.random() * 95}%`,
      dur: 4 + Math.random() * 6,
      delay: Math.random() * 5,
    },
  }));
}

// ─── Letras animadas del nombre ─────────────
function AnimatedTitle() {
  const text = "Evin";
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    text.split('').forEach((_, i) => {
      setTimeout(() => setVisible(v => [...v, i]), 300 + i * 180);
    });
  }, []);

  return (
    <h1 style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: 'clamp(4rem, 13vw, 10rem)',
      fontWeight: 900,
      lineHeight: 1,
      letterSpacing: '-.04em',
      color: '#F5EFE6',
      display: 'flex',
      gap: '.04em',
      justifyContent: 'center',
    }}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: visible.includes(i) ? 1 : 0,
            transform: visible.includes(i) ? 'translateY(0) rotate(0deg)' : 'translateY(40px) rotate(-6deg)',
            transition: 'opacity .6s ease, transform .6s ease',
            color: i === 0 ? '#D34E24' : '#F5EFE6',
          }}
        >
          {ch}
        </span>
      ))}
    </h1>
  );
}

// ─── Barra de "géneros" animada ─────────────
function GenreBar() {
  const genres = ['Lo-fi', 'Jazz', 'Funk', 'Soul', 'Indie', 'Hip-Hop', 'Bolero', 'Pop', 'Rock'];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % genres.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '.8rem',
      justifyContent: 'center',
      marginTop: '1.5rem',
    }}>
      <span style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: '.72rem',
        letterSpacing: '.18em',
        textTransform: 'uppercase',
        color: 'rgba(245,239,230,.4)',
      }}>
        Escuchando ahora
      </span>
      <span style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.1rem',
        fontStyle: 'italic',
        color: '#D34E24',
        minWidth: '80px',
        textAlign: 'left',
        transition: 'opacity .3s',
      }}>
        {genres[idx]}
      </span>
    </div>
  );
}

// ─── Vinilo giratorio ─────────────────────
function Vinyl() {
  return (
    <div style={{
      width: 'clamp(180px, 28vw, 320px)',
      aspectRatio: '1',
      borderRadius: '50%',
      background: 'conic-gradient(from 0deg, #1A1209, #2E1F0A, #563F1B, #1A1209, #2E1F0A)',
      boxShadow: '0 0 0 2px rgba(211,78,36,.3), 0 30px 80px rgba(0,0,0,.5)',
      animation: 'spin 8s linear infinite',
      position: 'relative',
      flexShrink: 0,
    }}>
      {/* Anillos decorativos */}
      {[35, 42, 49].map(p => (
        <div key={p} style={{
          position: 'absolute',
          inset: `${p}%`,
          borderRadius: '50%',
          border: '1px solid rgba(211,78,36,.2)',
        }} />
      ))}
      {/* Centro */}
      <div style={{
        position: 'absolute',
        inset: '44%',
        borderRadius: '50%',
        background: '#D34E24',
        boxShadow: '0 0 0 3px rgba(245,239,230,.15)',
      }} />
    </div>
  );
}

// ─── HERO PRINCIPAL ──────────────────────────
function Hero() {
  const notes = useRef(generateNotes(18)).current;

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #1A1209 0%, #2E1F0A 50%, #0D1F1E 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '4rem 1.5rem 3rem',
    }}>

      {/* Grain overlay via SVG */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        backgroundSize: '256px',
        opacity: .6,
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Glow circles */}
      <div style={{
        position: 'absolute', top: '20%', left: '15%',
        width: 'clamp(200px, 30vw, 400px)', aspectRatio: '1',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(211,78,36,.18) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '10%',
        width: 'clamp(150px, 25vw, 350px)', aspectRatio: '1',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,114,108,.22) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Notas musicales flotantes */}
      {notes.map(n => <MusicNote key={n.id} {...n} />)}

      {/* Contenido principal */}
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        textAlign: 'center',
        maxWidth: '900px',
      }}>

        {/* Badge */}
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '.72rem',
          letterSpacing: '.2em',
          textTransform: 'uppercase',
          color: '#D34E24',
          border: '1px solid rgba(211,78,36,.4)',
          padding: '.35rem 1.2rem',
          borderRadius: '99px',
          marginBottom: '.5rem',
        }}>
          Blog Personal · Música
        </div>

        {/* Nombre animado */}
        <AnimatedTitle />

        {/* Subtítulo */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          fontStyle: 'italic',
          color: 'rgba(245,239,230,.65)',
          maxWidth: '500px',
          lineHeight: 1.5,
          marginTop: '.5rem',
        }}>
          La música no es solo lo que escucho —<br/>
          <span style={{ color: '#D34E24' }}>es lo que soy</span>.
        </p>

        {/* Género rotativo */}
        <GenreBar />

        {/* Vinilo */}
        <div style={{ marginTop: '2.5rem' }}>
          <Vinyl />
        </div>

        {/* Scroll hint */}
        <div style={{
          marginTop: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '.5rem',
          animation: 'floatHint 2s ease-in-out infinite',
        }}>
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '.68rem',
            letterSpacing: '.15em',
            textTransform: 'uppercase',
            color: 'rgba(245,239,230,.3)',
          }}>
            Scroll para leer
          </span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(211,78,36,.6), transparent)',
          }} />
        </div>

      </div>

      {/* CSS Keyframes inyectados */}
      <style>{`
        @keyframes floatNote {
          0%   { opacity: 0; transform: translateY(0) rotate(0deg); }
          15%  { opacity: .7; }
          85%  { opacity: .7; }
          100% { opacity: 0; transform: translateY(-80px) rotate(20deg); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes floatHint {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(8px); }
        }
      `}</style>

    </section>
  );
}

// Montar en el DOM
const heroRoot = ReactDOM.createRoot(document.getElementById('react-hero'));
heroRoot.render(React.createElement(Hero));

// Inicializar reveal DESPUÉS de que React monta
setTimeout(() => {
  if (window.initReveal) window.initReveal();
  document.querySelectorAll('.reveal').forEach(el => {
    if (typeof revealObserver !== 'undefined') revealObserver.observe(el);
  });
}, 100);
