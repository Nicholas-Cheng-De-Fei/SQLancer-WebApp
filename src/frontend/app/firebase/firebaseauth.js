import { auth } from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { executeAddUser } from "./firestore";

// Sign in with given email and password
export function executeSignInWithEmailAndPassword (email, password) {
    return signInWithEmailAndPassword(auth, email, password);
}

// Register with email & password
export async function execureRegisterWithEmailAndPassword (userName, email, password, role) {
    await createUserWithEmailAndPassword(auth, email, password);
    updateProfile(auth.currentUser, {
        displayName: userName
    });
    const data = {
        uid : auth.currentUser.uid,
        role : role
    }
    // Add the role to the user collection
    await executeAddUser("users", data);

    // Force sign out to ask the user to sign in again after creation
    auth.signOut();
}

// Sign out
export function executeSignOut () {
    return auth.signOut();
}
