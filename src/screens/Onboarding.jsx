import { useEffect, useState } from 'react'
import Capibaya from '../components/Capibaya'
import { buatVault, gabungVault, bulanMulaiDefault } from '../lib/vault'

export default function Onboarding({ user, onMasuk, galat: galatMasuk }) {
  const kodeDariTautan = new URLSearchParams(window.location.search).get('gabung') || ''
  const [mode, setMode] = useState(kodeDariTautan ? 'gabung' : 'buat')
  const [setoran, setSetoran] = useState(20000)
  const [bulanMulai, setBulanMulai] = useState(bulanMulaiDefault())
  const [kode, setKode] = useState(kodeDariTautan)
  const [sibuk, setSibuk] = useState(false)
  const [galat, setGalat] = useState('')

  useEffect(() => { setGalat(galatMasuk || '') }, [galatMasuk])

  async function simpan() {
    setSibuk(true); setGalat('')
    try {
      if (mode === 'buat') {
        if (!(Number(setoran) >= 1000)) throw new Error('Setoran per bulan minimal Rp1.000.')
        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(bulanMulai)) throw new Error('Bulan mulai ditulis seperti 2026-11.')
        await buatVault({ user, setoranPerBulan: setoran, bulanMulai })
      } else {
        await gabungVault({ user, kode })
      }
      // App.jsx otomatis pindah ke Beranda lewat pantauProfil
    } catch (e) {
      setGalat(e.message || 'Terjadi kesalahan. Coba lagi.')
      setSibuk(false)
    }
  }

  return (
    <main className="layar">
      <section className="hero">
        <h1>HAI, AKU CAPIBAYA!</h1>
        <p>Temen nabung kalian berdua. Yuk mulai bareng!</p>
        <Capibaya mood="senang" latar={false} ukuran={180} />
      </section>

      {!user ? (
        <button className="tombol tombol-google" onClick={onMasuk}>
          Masuk dengan Google
        </button>
      ) : (
        <>
          <div className="baris">
            <button
              className={`tombol ${mode === 'buat' ? 'tombol-utama' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setMode('buat')}
            >Buat vault</button>
            <button
              className={`tombol ${mode === 'gabung' ? 'tombol-utama' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setMode('gabung')}
            >Gabung pakai kode</button>
          </div>

          {mode === 'buat' ? (
            <section className="kartu">
              <h2>Atur vault kalian dulu</h2>
              <label htmlFor="setoran">Setoran per bulan (per orang)</label>
              <input
                id="setoran" className="input input-nominal" inputMode="numeric"
                value={setoran} onChange={(e) => setSetoran(e.target.value.replace(/\D/g, ''))}
              />
              <label htmlFor="mulai">Bulan mulai</label>
              <input
                id="mulai" className="input" value={bulanMulai}
                onChange={(e) => setBulanMulai(e.target.value)} placeholder="2026-11"
              />
              <p className="kecil">Setelah dibuat, kamu dapat kode undangan untuk pasangan.</p>
            </section>
          ) : (
            <section className="kartu">
              <h2>Masukkan kode dari pasanganmu</h2>
              <label htmlFor="kode">Kode undangan</label>
              <input
                id="kode" className="input" value={kode} placeholder="CAPY-XXXXXX"
                onChange={(e) => setKode(e.target.value.toUpperCase())}
              />
            </section>
          )}

          {galat && <p className="galat" role="alert">{galat}</p>}

          <button className="tombol tombol-utama" onClick={simpan} disabled={sibuk}>
            {sibuk ? 'Menyimpan…' : mode === 'buat' ? 'Buat vault' : 'Gabung vault'}
          </button>
        </>
      )}

      {galat && !user && <p className="galat" role="alert">{galat}</p>}
    </main>
  )
}
