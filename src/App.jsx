import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider } from './firebase'
import { pantauProfil, pantauVault } from './lib/vault'
import Onboarding from './screens/Onboarding'
import Beranda from './screens/Beranda'

export default function App() {
  const [user, setUser] = useState(undefined)      // undefined = belum tahu, null = belum login
  const [profil, setProfil] = useState(undefined)  // undefined = memuat
  const [vault, setVault] = useState(null)
  const [galat, setGalat] = useState('')

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  useEffect(() => {
    if (!user) { setProfil(undefined); setVault(null); return }
    return pantauProfil(user.uid, (p) => setProfil(p || {}))
  }, [user])

  useEffect(() => {
    if (!profil?.vaultId) { setVault(null); return }
    return pantauVault(profil.vaultId, setVault)
  }, [profil?.vaultId])

  async function masuk() {
    setGalat('')
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (e) {
      setGalat('Gagal masuk dengan Google. Coba lagi.')
    }
  }

  if (user === undefined || (user && profil === undefined)) {
    return <main className="layar tengah"><p>Memuat…</p></main>
  }

  if (!user || !profil?.vaultId) {
    return <Onboarding user={user} onMasuk={masuk} galat={galat} />
  }

  if (!vault) return <main className="layar tengah"><p>Membuka vault…</p></main>

  return <Beranda user={user} vault={vault} onKeluar={() => signOut(auth)} />
}
