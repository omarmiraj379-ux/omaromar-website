
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBbOyhMHn6-GMDU0RF-8Tox1R_e-PXqOtY",
  authDomain: "my-customer-system.firebaseapp.com",
  projectId: "my-customer-system",
  storageBucket: "my-customer-system.firebasestorage.app",
  messagingSenderId: "575635944124",
  appId: "1:575635944124:web:f9ab10e3cf66b8351916b9"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
