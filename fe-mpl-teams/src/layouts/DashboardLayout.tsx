import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function DashboardLayout(){
    interface User {
        id: number;
        name: string;
        username: string;
        email: string;
        role: "admin" | "user";
        avatar: string;
    }

    const storedUser = localStorage.getItem("user");
    const [heroOpen, setHeroOpen] = useState<boolean>(false)

    const user: User | null = storedUser
    ? JSON.parse(storedUser)
    : null;


    const navigate = useNavigate();
    const location = useLocation();

    const isHeroActive = location.pathname.startsWith("/dashboard/hero")

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/dashboard/login", { replace: true });
    };

    return (
        <div className="min-h-screen flex">
            <div className="w-60 min-h-screen border-blue-300 border-r-2">
                <div className="flex justify-between flex-col items-center h-full p-4">
                    <div className="flex flex-col items-center">
                        <div className="mb-4 font-bold text-lg">Dashboard</div>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/home">Home</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/team">Team</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/tournament">Tournament</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/phase">Phase</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/event">Event</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/match">Match</NavLink>
                         {/* Hero Menu */}
            <button
                onClick={() => setHeroOpen(!heroOpen)}
                className={`flex justify-between items-center text-left ${
                    isHeroActive ? "text-blue-500" : ""
                }`}
            >
                Hero
                <span>{heroOpen ? "−" : "+"}</span>
            </button>

            {(heroOpen || isHeroActive) && (
                <div className="flex flex-col gap-3 ml-4 border-l-2 border-gray-300 pl-3">
                    <NavLink
                        to="/dashboard/hero"
                        end
                        className={({ isActive }) =>
                            isActive ? "text-yellow-500 font-semibold" : ""
                        }
                    >
                        Hero List
                    </NavLink>

                    <NavLink
                        to="/dashboard/hero/statistics"
                        className={({ isActive }) =>
                            isActive ? "text-yellow-500 font-semibold" : ""
                        }
                    >
                        Hero Statistics
                    </NavLink>
                </div>
            )}
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/standing">Standing</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "bg-blue-500 text-white rounded-sm p-0.5" : ""} to="/dashboard/region">Region</NavLink>
                    </div>
                    <div>
                        <img src={user?.avatar ? `http://localhost:8080${user.avatar}`: "/avatars/default.jpg"}
                            alt={user?.username}
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <p className="font-semibold mb-2">
                            {user?.username ?? "Guest"}
                        </p>
                        <button className="bg-red-500 text-white p-2 rounded" onClick={logout}>
                        Logout
                        </button>
                    </div>
                </div>
            </div>
            
            <main className="flex-1 p-4">
                <Outlet />
            </main>              
            
        </div>
        
    )
}