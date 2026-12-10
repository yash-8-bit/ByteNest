import { createContext, useContext, useEffect, useState, type Dispatch, type PropsWithChildren, type SetStateAction } from "react";
import type { UserInterface } from "../types/user.type";
import { apiFunction } from "../util/apiFunction";
import Api from "../lib/Api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router"
interface Auth {
    user: UserInterface | null;
    setUser: Dispatch<SetStateAction<UserInterface | null>>;
    logOut: () => void;
}


const AuthContext = createContext<Auth>({
    user: null,
    logOut: () => { },
    setUser: () => { }
});


export const AuthProvider = ({ children }: PropsWithChildren) => {
    const navigate = useNavigate();
    const [user, setUser] = useState<UserInterface | null>(null);
    const logOut = apiFunction(async () => {
        const res = await Api.post("/api/google-auth/remove");
        if (res.status === 200) {
            toast.success("Logout Success");
            setUser(null);
            if (location.href.includes("dashboard")) {
                navigate("/")
            }
        }
    })
    useEffect(() => {
        apiFunction(async () => {
            const res = await Api.get("/api/user", {
                validateStatus: () => true
            });
            if (res.status === 200) {
                setUser(res.data.data)
            }
            if (res.status === 401) {
                if (location.href.includes("dashboard")) {
                    navigate("/")
                }
            }
        })()
    }, [])
    return (
        <AuthContext.Provider value={{ user, logOut, setUser }} >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const auth = useContext(AuthContext);
    if (!auth) throw new Error("Auth Context Not Defined");
    return auth;
}

