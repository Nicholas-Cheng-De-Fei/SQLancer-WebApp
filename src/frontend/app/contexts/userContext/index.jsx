import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "@/app/firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";

const UserContext = createContext();

export const UserAuthContextProvider = ({children}) => {

    const [userID, setUserID] = useState(null);
    
    // On page update listen if the auth state has changed on firebase
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                console.log(currentUser);
                setUserID(currentUser.uid);
            } else {
                setUserID(null);
            }
        });
        return () => {
            unsubscribe();
        }
    }, []);

    const values = {
        userID
    }

    return (
        <UserContext.Provider value = {values}>
            {children}
        </UserContext.Provider>
    );
}

export const UserAuth = () => {
    return useContext(UserContext);
}