import { createContext, useContext, useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("lms_user");
        return stored ? JSON.parse(stored) : null;
    });

    const login = async (username, password) => {
        const { data } = await axiosClient.post("/api/auth/login", { username, password });
        localStorage.setItem("lms_token", data.token);
        localStorage.setItem("lms_user", JSON.stringify(data));
        setUser(data);
        return data;
    };

    const registerLearner = async (payload) => {
        const { data } = await axiosClient.post("/api/auth/register", payload);
        localStorage.setItem("lms_token", data.token);
        localStorage.setItem("lms_user", JSON.stringify(data));
        setUser(data);
        return data;
    };

    const logout = () => {
        localStorage.removeItem("lms_token");
        localStorage.removeItem("lms_user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, registerLearner, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}