
import { useState, useRef, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
    UserCircle,
    LogOut,
    ChevronDown,
    Star
} from "lucide-react"

interface User {
    name: string
    username: string
    email: string
    avatar?: string
}

interface Props {
    user: User
}

export default function UserDropdown({ user }: Props) {
    const apiUrl = import.meta.env.VITE_API_URL
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const navigate = useNavigate()

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            )
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        navigate("/login", { replace: true })
    }

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2"
            >
                <img
                    src={user.avatar ? `${apiUrl}/${user.avatar}` : "/avatars/default.jpg"}
                    alt="Avatar"
                    className="w-9 h-9 rounded-full object-cover"
                />

                <ChevronDown size={16} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-56
                    rounded-lg border bg-white shadow-lg z-50">

                    <div className="p-3 border-b">
                        <p className="font-semibold">
                            {user.name}
                        </p>
                        <p className="text-sm text-gray-500">
                            {user.email}
                        </p>
                    </div>

                    <div className="p-1">
                        <Link
                            to="/profile"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-2
                                px-3 py-2 rounded-md
                                hover:bg-gray-100"
                        >
                            <UserCircle size={18} />
                            User Profile
                        </Link>

                        <Link
                            to="/favourite"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-2
                                px-3 py-2 rounded-md
                                hover:bg-gray-100"
                        >
                            <Star size={18} />
                            Favourite
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2
                                w-full px-3 py-2 rounded-md
                                text-red-600 hover:bg-red-50"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
