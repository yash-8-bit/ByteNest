import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import Api from "../lib/Api";
import { apiFunction } from "../util/apiFunction";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const GoogleButton = ({
    size = "medium",
    text = "continue_with"
}: {
    size?: "small" | "medium" | "large",
    text?: "signin" | "signin_with" | "signup_with" | "continue_with"
}) => {
    const { setUser } = useAuth();
    const [loading, setLoading] = useState<boolean>(false);
    const handleSuccess = apiFunction(async (credentialResponse: CredentialResponse) => {
        const res = await Api.post("/api/google-auth", {
            token: credentialResponse.credential
        });
        if (res.status === 201) {
            toast.success("Login Successful");
            setUser(res.data.data)
        }

    }, setLoading);

    return (
        <div className="inline-flex items-center justify-center
          px-4 py-2
         [&>div]:!w-full [&>div>div]:!w-full [&_iframe]:!mx-auto">
            <GoogleLogin
                onSuccess={handleSuccess}
                theme="outline"
                shape="rectangular"
                size={size}
                text={text}
            />
        </div>
    );
};

export default GoogleButton;
