import type React from "react";
import toast from "react-hot-toast";

export function apiFunction(callback: (...args : any[]) => Promise<void>,
    setLoading?: React.Dispatch<React.SetStateAction<boolean>>,
    onerror?: Function
) {
    return async (...args : any[]) => {
        try {
            setLoading?.(true);
            await callback(...args);
        }
        catch (error: any) {
            if (error.response && error.response.data) {
                toast.error(error.response.data?.message || "Server Error")
                onerror?.();
                return;
            }
        }
        finally {
            setLoading?.(false);
        }
    }
}