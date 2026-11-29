import api from "../../../services/axios"
import { useState, type FormEventHandler } from "react"
import { useNavigate } from "react-router-dom"

export default function DashboardLogin(){
    const navigate = useNavigate();

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState<string>("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

interface LoginResponse {
    message: string;
    token: string;
    user: {
    id: number;
    name: string;
    username: string;
    email: string;
    role: "admin" | "user";
    };
}

const submit : FormEventHandler<HTMLFormElement>= async(e) => {
        e.preventDefault()
        try {
            const response = await api.post("/auth/login", {
                login: login.trim(),
                password: password
            });

            const data = response.data

            if (data.user.role !== "admin") {
                setError("Akun ini tidak memiliki akses admin.");
                return;
            }

            
            if(data.token) {
                setToken(data.token);
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate("/dashboard/team");
            }
            
        }catch (err: any) {
            console.error(error)
            setError(
            err.response?.data?.message ??
            "Tidak dapat terhubung ke server."
        );
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="w-xl bg-gray-400">
            <p className="text-2xl font-bold text-center">Dashboard Login</p>
            <form onSubmit={submit} className="flex flex-col m-4">
                <div className="mb-4">
                    <div>   
                    <label className="input-label">Username/Email</label>
                        <input type="text" className="input-field w-full" onChange={(e) => setLogin(e.target.value)}/>
                    </div>
                    <div>   
                        <label className="input-label">Password</label>
                        <input type="password" className="input-field w-full" onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                </div>
                {error && (
            <p
            role="alert"
            className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
            {error}
            </p>
        )}
                <button className="button w-full">Login</button>
                <div className="text-xs m-2">*Gunakan akun admin untuk login ke dashboard.</div>
            </form>
        </div>
    )
}