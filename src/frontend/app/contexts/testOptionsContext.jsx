"use client";

import { createContext, useContext, useState } from "react";
import options from "data/options/dbmsOptions.json"


const TestOptionsContext = createContext();

export const TestOptionsProvider = ({ children }) => {
    const dbmsList = Object.keys(options)
    const [commandOptions, setCommandOptions] = useState({
        dbms: dbmsList[0],
        globalOptions: {},
        dbmsOptions: {}
    });

    const resetOptions = () => {
        setCommandOptions((prevOptions) => ({
            dbms: prevOptions.dbms, // Keep current dbms
            globalOptions: {},      // Reset globalOptions
            dbmsOptions: {}         // Reset dbmsOptions
        }));
    };

    return (
        <TestOptionsContext.Provider value={{ commandOptions, setCommandOptions, resetOptions }}>
            {children}
        </TestOptionsContext.Provider>
    );
};

// Custom Hook for easy access
export const useTestOptions = () => useContext(TestOptionsContext);