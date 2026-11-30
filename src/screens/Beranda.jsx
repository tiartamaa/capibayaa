import { useState } from 'react'
import Capibaya from '../components/Capibaya'
import { tautanUndangan } from '../lib/vault'

// Sementara: ringkasan vault + status pairing. Mood, Checklist, dan Dashboard menyusul (langkah 3-5).
export default function Beranda({ user, vault, onKeluar }) {
  const [tersalin, setTersalin] = useState('')
  const anggota = vault.members.map((uid) => ({
    uid,
    nama: vault.memberNames?.[uid] || 'Anggota',
    saya: uid === user.uid
  }))
  const lengkap = anggota.length === 2

  async function salin(teks, label) {
    try {
      await navigator.clipboard.writeText(teks)
      setTersalin(label)
      setTimeout(() => setTersalin(''), 2000)
    } catch {
      setTersalin('Gagal menyalin, salin manual ya.')
    }
  }

  return (
    <main className="layar">
      <section className="hero">
        <h1>VAULT SIAP!</h1>
        <p>Setoran Rp{vault.setoranPerBulan.toLocaleString('id-ID')} per orang · mulai {vault.bulanMulai}</p>
        <Capibaya mood={lengkap ? 'kalem' : 'senang'} latar={false} ukuran={180} />
      </section>

      <section className="kartu">
        <h2>{lengkap ? 'Kalian sudah berdua' : 'Undang pasangan (khusus 2 orang)'}</h2>
        {!lengkap && (
          <>
            <div className="baris">
              <div className="kode" aria-label="Kode undangan">{vault.inviteCode}</div>
              <button className="tombol tombol-utama" onClick={() => salin(vault.inviteCode, 'Kode disalin')}>Salin</button>
            </div>
            <button className="tombol" style={{ background: 'var(--mood-netral)' }}
              onClick={() => salin(tautanUndangan(vault.inviteCode), 'Tautan disalin')}>
              Salin tautan undangan
            </button>
            <p className="kecil" aria-live="polite">{tersalin || 'Bagikan kode atau tautan ke pasanganmu.'}</p>
          </>
        )}
        <div className="baris">
          {anggota.map((a) => (
            <div key={a.uid} className={`pil ${lengkap || a.saya ? 'pil-ok' : 'pil-tunggu'}`}>
              ✓ {a.nama}{a.saya ? ' (kamu)' : ''}
            </div>
          ))}
          {!lengkap && <div className="pil pil-tunggu">⏳ Menunggu pasangan</div>}
        </div>
      </section>

      <button className="tombol" style={{ background: 'var(--kartu-putih)' }} onClick={onKeluar}>
        Keluar
      </button>
    </main>
  )
}
