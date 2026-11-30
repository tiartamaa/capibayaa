// Maskot Capibaya (vektor geometris). Koordinat sama dengan papan aset FigCraft (184 x 140).
export const MOOD = {
  senang:   { warna: 'var(--mood-senang)',      nama: 'Senang' },
  kalem:    { warna: 'var(--mood-kalem)',       nama: 'Kalem' },
  semangat: { warna: 'var(--mood-semangat)',    nama: 'Semangat' },
  cemas:    { warna: 'var(--mood-cemas-capek)', nama: 'Cemas' },
  capek:    { warna: 'var(--mood-cemas-capek)', nama: 'Capek' },
  gabut:    { warna: 'var(--mood-gabut)',       nama: 'Gabut' },
  netral:   { warna: 'var(--mood-netral)',      nama: 'Netral' }
}

const TEKS = 'var(--teks-utama)'

function Mata({ mood }) {
  const mendatar = { kalem: 3, capek: 3, cemas: 4, gabut: 4 }[mood]
  if (mendatar) {
    const geser = mood === 'gabut' ? 3 : 0
    const y = mood === 'capek' ? 53 : 50
    return (
      <>
        <ellipse cx={78 + geser} cy={y} rx="3" ry={mendatar / 2} fill={TEKS} />
        <ellipse cx={105 + geser} cy={y} rx="3" ry={mendatar / 2} fill={TEKS} />
      </>
    )
  }
  const r = mood === 'semangat' ? 4.5 : 3
  return (
    <>
      <circle cx="78" cy="51" r={r} fill={TEKS} />
      <circle cx="105" cy="51" r={r} fill={TEKS} />
      {mood === 'semangat' && (
        <>
          <circle cx="79.5" cy="49.5" r="1.5" fill="#fff" />
          <circle cx="106.5" cy="49.5" r="1.5" fill="#fff" />
        </>
      )}
    </>
  )
}

function Mulut({ mood }) {
  const bentuk = {
    senang:   'M80 68 L102 68 Q91 83 80 68 Z',
    semangat: 'M80 68 L102 68 Q91 83 80 68 Z',
    kalem:    'M85 69 L97 69 Q91 76 85 69 Z',
    cemas:    'M83 77 Q91 70 99 77 L99 79.5 Q91 72 83 79.5 Z',
    capek:    'M80 78 L102 78 L102 83 L80 83 Z',
    gabut:    'M80 70 Q88 74 96 67 L97 69.5 Q88 77 80 73 Z',
    netral:   'M85 69 L97 69 Q91 74 85 69 Z'
  }[mood]
  return <path d={bentuk} fill="#7F1D1D" />
}

function Aksesori({ mood }) {
  if (mood === 'semangat')
    return (
      <>
        <rect x="58" y="36" width="67" height="9" rx="4" fill="#DC2626" />
        <circle cx="123" cy="40" r="6" fill="#B91C1C" />
        <path d="M126 43 L141 47 L135 55 L130 49 Z" fill="#DC2626" />
      </>
    )
  if (mood === 'cemas')
    return (
      <>
        <path d="M72 41 L84 38" stroke={TEKS} strokeWidth="2" fill="none" />
        <path d="M100 38 L112 41" stroke={TEKS} strokeWidth="2" fill="none" />
        <path d="M133 38 Q140 48 133 54 Q126 48 133 38 Z" fill="#fff" />
      </>
    )
  if (mood === 'capek')
    return <text x="130" y="38" fontSize="16" fontWeight="800" fill={TEKS}>Zzz</text>
  if (mood === 'gabut')
    return <text x="130" y="38" fontSize="20" fontWeight="800" fill={TEKS}>…</text>
  return null
}

export default function Capibaya({ mood = 'senang', latar = true, ukuran = 184, judul }) {
  const m = MOOD[mood] || MOOD.senang
  const tinggi = Math.round((ukuran * 140) / 184)
  return (
    <svg
      width={ukuran}
      height={tinggi}
      viewBox="0 0 184 140"
      role="img"
      aria-label={judul || `Capibaya, ekspresi ${m.nama}`}
    >
      {latar && <rect width="184" height="140" rx="16" fill={m.warna} />}
      <ellipse cx="67" cy="112" rx="13" ry="6" fill="#8A5A36" />
      <ellipse cx="117" cy="112" rx="13" ry="6" fill="#8A5A36" />
      <ellipse cx="91.5" cy="91" rx="50.5" ry="25" fill="#A16F45" />
      <circle cx="68.5" cy="35.5" r="7.5" fill="#8A5A36" />
      <circle cx="114.5" cy="35.5" r="7.5" fill="#8A5A36" />
      <rect x="58" y="31" width="67" height="53" rx="26" fill="#B98355" />
      <rect x="74" y="57" width="36" height="26" rx="12" fill="#E3B98A" />
      <ellipse cx="69.5" cy="62" rx="4.5" ry="3" fill="#F9A8A8" />
      <ellipse cx="113.5" cy="62" rx="4.5" ry="3" fill="#F9A8A8" />
      <ellipse cx="91.5" cy="62.5" rx="4.5" ry="2.5" fill="#3B2A1E" />
      <Mata mood={mood} />
      <Mulut mood={mood} />
      <Aksesori mood={mood} />
    </svg>
  )
}
