
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  deleteDoc,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// 1. CONFIGURAÇÃO DO SEU FIREBASE
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_AUTH_DOMAIN",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

// 2. INICIALIZAÇÃO
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

// 3. MANTER LOGIN ENTRE OS APLICATIVOS
export const loginPersistence = setPersistence(
  auth,
  browserLocalPersistence
);

// 4. FUNÇÃO DE LOGIN
export async function entrar(email, senha) {
  await loginPersistence;
  return signInWithEmailAndPassword(auth, email, senha);
}

// 5. SAIR DA CONTA
export function sair() {
  return signOut(auth);
}

// 6. OBSERVAR LOGIN
export function observarLogin(callback) {
  return onAuthStateChanged(auth, callback);
}

// 7. CAMINHO DE DADOS DE CADA APLICATIVO
export function registros(appId) {
  const permitidos = [
    "financeiro",
    "cofrinhos",
    "mercado",
    "estudo"
  ];

  if (!permitidos.includes(appId)) {
    throw new Error("Aplicativo não autorizado");
  }

  if (!auth.currentUser) {
    throw new Error("Faça login primeiro");
  }

  return collection(
    db,
    "users",
    auth.currentUser.uid,
    "apps",
    appId,
    "records"
  );
}

// 8. SALVAR OU ATUALIZAR REGISTRO
export async function salvar(appId, id, dados) {
  const ref = doc(registros(appId), id);

  return setDoc(ref, {
    ...dados,
    atualizadoEm: serverTimestamp()
  }, { merge: true });
}

// 9. CONSULTAR REGISTROS
export async function listar(appId) {
  const resultado = await getDocs(registros(appId));

  return resultado.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

// 10. ACOMPANHAR ALTERAÇÕES EM TEMPO REAL
export function acompanhar(appId, callback, erro) {
  return onSnapshot(
    registros(appId),
    snapshot => {
      callback(snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      })));
    },
    erro
  );
}

// 11. EXCLUIR REGISTRO
export function excluir(appId, id) {
  return deleteDoc(doc(registros(appId), id));
}
