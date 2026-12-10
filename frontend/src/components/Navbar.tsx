import { useAuth } from '../context/AuthContext'
import  { Account } from './Account';
import GoogleButton from './GoogleButton'
import { Link } from 'react-router'

function Navbar({
    showLeftButton = true
}:{
    showLeftButton : boolean
}) {
    const { user } = useAuth();
    return (
        <header

            style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}

            className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#fbfbfd]/85 backdrop-blur-xl">
            <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1d1d1f] text-sm font-bold text-white shadow-xs">
                        D
                    </span>
                    <span className="text-lg font-bold tracking-[-0.025em] text-[#1d1d1f]">
                        DropNest
                    </span>
                </Link>

                {showLeftButton &&<div>
                    {user ? <Account  /> : <GoogleButton text="signin" />}
                </div>}
            </div>
        </header>
    )
}

export default Navbar