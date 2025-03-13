import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

// Sign in with given email and password
export const executeSignInWithEmailAndPassword = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
}

export const executeSignOut = () => {
    return auth.signOut();
}