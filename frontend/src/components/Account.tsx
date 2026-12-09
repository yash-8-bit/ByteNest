import { useState } from 'react';
import { LogOut, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { createPortal } from 'react-dom';


export const Account = () => {
    const { logOut, user } = useAuth();
    const [isOpen, setIsOpen] = useState<boolean>(false);

    if (!user) return null;
    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Account"
                className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-black/10 shadow-sm 
                   transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
            >
                <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                />
            </button>

            {isOpen && (
                createPortal(<>
                    <div 
                    style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}

                    className="fixed  inset-0 z-50 flex items-center justify-center p-4">

                        <div
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0  bg-black/25 backdrop-blur-md transition-opacity"
                        />

                        <div className="relative z-10 w-full max-w-[320px] rounded-[28px] bg-white/85 backdrop-blur-2xl 
                          border border-white/60 shadow-2xl p-6 text-center animate-in zoom-in-95 duration-200">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-neutral-200/70 
                         hover:bg-neutral-300/80 flex items-center justify-center text-neutral-500"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <img
                                src={user.picture}
                                alt={user.name}
                                className="mx-auto mt-2 mb-4 w-20 h-20 rounded-full object-cover ring-1 ring-black/10 shadow-md"
                            />

                            <h2 className="text-[19px] font-semibold tracking-tight text-neutral-900">
                                {user.name}
                            </h2>
                            <p className="mt-0.5 text-[13.5px] text-neutral-500 truncate">
                                {user.email}
                            </p>

                            <div className="my-5 h-px w-full bg-neutral-200/80" />

                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    logOut();
                                }}
                                className="w-full py-2.5 px-4 rounded-2xl bg-neutral-100 hover:bg-red-500/10 
                         text-[#FF3B30] font-medium text-[15px] transition-colors flex items-center justify-center gap-2"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Log Out</span>
                            </button>
                        </div>
                    </div>
                </>, document.body)

            )}
        </>
    );
};