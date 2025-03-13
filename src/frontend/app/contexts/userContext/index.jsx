import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "@/app/firebase/firebase"; 
import { onAuthStateChanged } from "firebase/auth";

// This is the context for the user.
// It will store user information and it can be passed around the application easily

const UserContext = createContext();

export function useAuth() {
    return useContext(UserContext);
}

export function UserProvider({ children }) {

    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, initializeUser);
        return unsubscribe;
    }, []);

    async function initializeUser(user) {
        if (user) {
            setUser({ ...user });
            setIsLoggedIn(true);
        } else {
            setUser(null);
            setIsLoggedIn(false);
        }
        setLoading(false);
    }

    const value = {
        user,
        isLoggedIn,
        loading
    }

    ereturn (
        <UserContext.Provider value = {value}>
            {!loading && children}
        </UserContext.Provider>
    )
}