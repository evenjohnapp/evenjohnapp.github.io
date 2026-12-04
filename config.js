// Configuração do projeto Firebase "contas-de-grupo" (não é secreta: a segurança está nas regras do Firestore)
export const firebaseConfig = {
  apiKey: "AIzaSyDf2FSK8uwLF4Y7qfR5f9FwVW6e1CioqNw",
  authDomain: "contas-de-grupo.firebaseapp.com",
  projectId: "contas-de-grupo",
  storageBucket: "contas-de-grupo.firebasestorage.app",
  messagingSenderId: "218772926881",
  // 🔔 chave pública das notificações: Firebase → Definições do projeto → Cloud Messaging → Certificados web push
  vapidKey: "BK54XY1aB4yk6yd-WT1m-YS6xoQxcPWMh52Dr3pFZBEMQsSBXp-3zvGRkpOFO5SsK6nSOqtxgc8Pcaqlg7GeylQ",
  appId: "1:218772926881:web:be5b99243e87af5173dbe0"
};
