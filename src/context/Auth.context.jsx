import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null); //* {provider ,consumer}
export default function AuthProvider({children}) {
    const [token, setTokenState] = useState(() => {
        // Initialize state from localStorage
        return localStorage.getItem('token') || null;
    });
    
    // Wrapper function for setToken that also saves to localStorage
    const setToken = (newToken) => {
        if (newToken) {
            localStorage.setItem('token', newToken);
        } else {
            localStorage.removeItem('token');
        }
        setTokenState(newToken);
    };
    
    return <AuthContext.Provider value={[token, setToken]}>
        {children}
    </AuthContext.Provider>
}