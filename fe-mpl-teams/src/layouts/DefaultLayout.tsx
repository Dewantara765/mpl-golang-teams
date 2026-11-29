import { NavLink, Outlet, useNavigate,  } from "react-router-dom";


export default function DefaultLayout(){
    interface User {
        id: number;
        name: string;
        username: string;
        email: string;
        role: "admin" | "user";
    }

    const storedUser = localStorage.getItem("user");

    const user: User | null = storedUser
    ? JSON.parse(storedUser)
    : null;


    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    };
    return (
        <div className="w-full h-10 bg-sky-500 ">
            <div className="flex justify-between items-center h-full px-4 text-white font-semibold">
                <div className="flex gap-3">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/tournament">Tournament</NavLink>
                    <NavLink to="/heroes">Heroes</NavLink>
                </div>
                <div className="flex gap-2">
                    {user?.username ?? "Guest"}
                    <button className="bg-red-500 text-white p-1 rounded" onClick={logout}>
                        Logout
                        </button>
                </div>
                
                
            </div>
            <Outlet />
        </div>
    )

}