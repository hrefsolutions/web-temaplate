import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_APP_apiKey,
  authDomain: process.env.NEXT_APP_authDomain,
  projectId: process.env.NEXT_APP_projectId,
  storageBucket: process.env.NEXT_APP_storageBucket,
  messagingSenderId: process.env.NEXT_APP_messagingSenderId,
  appId: process.env.NEXT_APP_appId,
};

export const templatehospedajes = initializeApp(firebaseConfig);
export const auth = getAuth();
