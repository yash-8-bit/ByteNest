import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";
import type { UserInterface } from "../types/user.type";
import { apiFunction } from "../util/apiFunction";
import Api from "../lib/Api";
import toast from "react-hot-toast";

interface Auth {
    user: UserInterface | null;
    logOut: () => void;
}


const AuthContext = createContext<Auth>({
    user: null,
    logOut: () => { }
});


export const AuthProvider = ({ children }: PropsWithChildren) => {
    const [user, setUser] = useState<UserInterface | null>(null);
    const logOut = apiFunction(async () => {
        const res = await Api.get("/api/google-auth/remove");
        if (res.status === 200) {
            toast.success("Logout Success");
        }
    })
    useEffect(() => {
        apiFunction(async () => {
            const res = await Api.get("/api/user");
            if (res.status === 200) {
                setUser(res.data.data)
            }
        })()
    }, [])
    return (
        <AuthContext.Provider value={{ user, logOut }} >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const auth = useContext(AuthContext);
    if (!auth) throw new Error("Auth Context Not Defined");
    return auth;
}

