import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { initializeAuth } from 'firebase/auth'
import { persistence } from './authPersistence'

const firebaseConfig = {
  apiKey: "AIzaSyBgMR4RJcS1pKYzrHtv3J76oPzWzEzy7IE",
  authDomain: "iwamad-chat-91a18.firebaseapp.com",
  databaseURL:
    "https://iwamad-chat-91a18-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-91a18",
  storageBucket: "iwamad-chat-91a18.firebasestorage.app",
  messagingSenderId:  "655847235520",
  appId: "1:655847235520:web:9cd6d08e3ccbae2ff87225",
}

export const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
export const auth = initializeAuth(app, { persistence });