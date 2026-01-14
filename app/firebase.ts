import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "khsmahasiswa-a2b24.firebaseapp.com",
  databaseURL: "https://khsmahasiswa-a2b24-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "khsmahasiswa-a2b24",
  storageBucket: "khsmahasiswa-a2b24.appspot.com",
  messagingSenderId: "ISI",
  appId: "ISI"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
