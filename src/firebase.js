import { initializeApp } from "firebase/app"

import { getFirestore } from "firebase/firestore"

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCpcNnjEg4oEG1WRnRc_jMYSLqQgYQUdSg",
  authDomain: "royal-salon-c9a5b.firebaseapp.com",
  projectId: "royal-salon-c9a5b",
  storageBucket: "royal-salon-c9a5b.firebasestorage.app",
  messagingSenderId: "43625204290",
  appId: "1:43625204290:web:9b643c577953ffce72bbdb",
  measurementId: "G-Q7QYZJLZNY"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)

export const auth = getAuth(app)

export const provider =
  new GoogleAuthProvider()