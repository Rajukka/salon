import { initializeApp } from "firebase/app"

import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCFbeCp-tNediUQjANgXf4yt_m__kWDssY",
  authDomain: "royal-salon-28d60.firebaseapp.com",
  projectId: "royal-salon-28d60",
  storageBucket: "royal-salon-28d60.firebasestorage.app",
  messagingSenderId: "263848261733",
  appId: "1:263848261733:web:87497fdfc7283fa92f6e8c"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)