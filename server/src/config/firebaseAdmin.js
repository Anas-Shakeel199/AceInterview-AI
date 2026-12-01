import { getApps, initializeApp, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const firebaseApp =
    getApps().length > 0
        ? getApps()[0]
        : initializeApp({
              credential: applicationDefault(),
          });

const adminAuth = getAuth(firebaseApp);

export { adminAuth };
