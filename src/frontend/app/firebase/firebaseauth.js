import { auth } from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

// Sign in with given email and password
export const executeSignInWithEmailAndPassword = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
}

// Sign out
export const executeSignOut = () => {
    return auth.signOut();
}

// Register with email & password
export async function execureRegisterWithEmailAndPassword (userName, email, password, role) {
    await createUserWithEmailAndPassword(auth, email, password);
    updateProfile(auth.currentUser, {
        displayName: userName
    });
    console.log(auth.currentUser);
}