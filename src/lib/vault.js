import {
  collection, doc, getDoc, setDoc, updateDoc, onSnapshot,
  serverTimestamp, arrayUnion
} from 'firebase/firestore'
import { db } from '../firebase'

// Tanpa huruf/angka yang mudah tertukar (0/O, 1/I)
const ABJAD = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function buatKodeUndangan() {
  const acak = crypto.getRandomValues(new Uint8Array(6))
  return 'CAPY-' + Array.from(acak, (b) => ABJAD[b % ABJAD.length]).join('')
}

export function tautanUndangan(kode) {
  return `${window.location.origin}/?gabung=${kode}`
}

export function bulanMulaiDefault() {
  return '2026-11'
}

// Dipanggil sekali oleh anggota pertama (pembuat vault)
export async function buatVault({ user, setoranPerBulan, bulanMulai }) {
  const vaultRef = doc(collection(db, 'vaults'))
  const kode = buatKodeUndangan()

  await setDoc(vaultRef, {
    members: [user.uid],
    memberNames: { [user.uid]: user.displayName || 'Anggota 1' },
    setoranPerBulan: Number(setoranPerBulan),
    bulanMulai,
    inviteCode: kode,
    roundNumber: 1,
    createdAt: serverTimestamp()
  })
  await setDoc(doc(db, 'invites', kode), {
    vaultId: vaultRef.id,
    createdBy: user.uid,
    createdAt: serverTimestamp()
  })
  await setDoc(doc(db, 'users', user.uid), { vaultId: vaultRef.id }, { merge: true })
  return vaultRef.id
}

// Dipanggil oleh pasangan yang membuka tautan / memasukkan kode
export async function gabungVault({ user, kode }) {
  const kodeBersih = kode.trim().toUpperCase()
  const undangan = await getDoc(doc(db, 'invites', kodeBersih))
  if (!undangan.exists()) throw new Error('Kode undangan tidak ditemukan. Cek lagi penulisannya.')

  const { vaultId } = undangan.data()
  const vaultRef = doc(db, 'vaults', vaultId)

  try {
    await updateDoc(vaultRef, {
      members: arrayUnion(user.uid),
      [`memberNames.${user.uid}`]: user.displayName || 'Anggota 2'
    })
  } catch {
    throw new Error('Vault ini sudah berisi 2 anggota atau kodenya tidak berlaku.')
  }
  await setDoc(doc(db, 'users', user.uid), { vaultId }, { merge: true })
  return vaultId
}

export function pantauProfil(uid, callback) {
  return onSnapshot(doc(db, 'users', uid), (snap) => callback(snap.exists() ? snap.data() : null))
}

export function pantauVault(vaultId, callback) {
  return onSnapshot(doc(db, 'vaults', vaultId), (snap) =>
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null)
  )
}
