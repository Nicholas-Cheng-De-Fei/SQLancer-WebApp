import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "@/app/firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { retrieveUserRole } from "@/app/firebase/firestore";

const UserContext = createContext();

export const UserAuthContextProvider = ({children}) => {

    const [userID, setUserID] = useState(null);
    const [userName, setUserName] = useState(null);
    const [role, setUserRole] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    
    // On page update listen if the auth state has changed on firebase
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUserName(currentUser.displayName);
                setUserID(currentUser.uid);
                retrieveUserRole(currentUser.uid).then((roleDoc) => {
                    setUserRole(roleDoc.role);
                }).then(() => {
                    setIsLoggedIn(true);
                });
            } else {
                // In the event of a sign out rest the context
                resetUserStatus();
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    const resetUserStatus = () => {
        setUserID(null);
        setUserName(null);
        setUserRole(null);
        setIsLoggedIn(false);
    }

    const values = {
        userID,
        userName,
        role,
        isLoggedIn,
    }

    return (
        <UserContext.Provider value = {values}>
            {children}
        </UserContext.Provider>
    );
}

export const UserAuthContext = () => {
    return useContext(UserContext);
}