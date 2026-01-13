import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { firebaseConfig } from "./config";

export function initializeFirebase(config = firebaseConfig): FirebaseApp {
  return getApps().length > 0 ? getApp() : initializeApp(config);
}
