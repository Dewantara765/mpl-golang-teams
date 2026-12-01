import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import api from "../../services/axios"
import {toast} from "react-toastify"
export default function UserProfile(){
    const [name, setName] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [avatar, setAvatar] = useState<File | null>(null);
    const [avatarError, setAvatarError] = useState<string | null>(null);
    const [current_password, setCurrentPassword] = useState<string>("");
    const [new_password, setNewPassword] = useState<string>("");
    const [confirm_password, setConfirmPassword] = useState<string>("");
    const navigate = useNavigate();
    const [preview, setPreview] = useState<string | null>(null);
    const [show_password, setShowPassword] = useState<boolean>(false);
    

    interface User {
        id: number;
        name: string;
        username: string;
        email: string;
        role: "admin" | "user";
        avatar: string;
    }


    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0]
            const maxSize = 2 * 1024 * 1024

            if (file.size > maxSize) {
                setAvatarError("Ukuran file maksimal 2 MB")
                setAvatar(null)
                e.target.value = ""
                return
            }
            setAvatar(file)
            setAvatarError(null)
            setPreview(URL.createObjectURL(file))
        }
    }

    useEffect(() => {
        document.title = "Profil pengguna"

        const fetchProfile = async () => {
            try {
                const response = await api.get("/api/profile");
                const userData = response.data.data;
                setName(userData.name);
                setUsername(userData.username);
                setEmail(userData.email);
                setAvatar(userData.avatar);
                setPreview(`http://localhost:8080/${userData.avatar}`);

            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };

        fetchProfile();
    },[])

    const updateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.put("/api/profile", {
                name,
                username,
                email,
            });
            navigate("/"); 
            localStorage.setItem("user", JSON.stringify(response.data.data)); // Update local storage with new profile data
            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile:", error);
            toast.error("Failed to update profile.");
        }
    };

    const updateAvatar = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!avatar) {
                toast.error("Please select an avatar to upload.");
                return;
            }
            const formData = new FormData();
            formData.append("avatar", avatar);
            const response = await api.put("/api/profile/avatar", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            setPreview(URL.createObjectURL(avatar));
            toast.success("Avatar updated successfully!");
        } catch (error) {
            console.error("Error updating avatar:", error);
            toast.error("Failed to update avatar.");
        }
    };

    const updatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (new_password !== confirm_password) {
                toast.error("New password and confirm password do not match.");
                return;
            }
        await api.put("/api/profile/password", {
            current_password,
            new_password,
            confirm_password
            
        });
        navigate("/");
        toast.success("Password updated successfully!");
        
        } catch (error) {
            toast.error("Failed to update password.");
        }
    }

    return (
        <div className="grid grid-cols-4 gap-4 p-4">
            <div className="border-2 border-blue-500 flex flex-col  items-center p-2">
                <img
                    src={preview || `http://localhost:8080/${avatar}` || "/avatars/default.jpg"}
                    alt="Avatar"
                    className="w-16 h-16 rounded-full object-cover"
                />
                <div className="font-bold text-xl">{name}</div>
                <div className="text-sm text-gray-500">{email}</div>
            </div>

            <div className="border-2 border-blue-500 col-span-2 p-4">
                <form onSubmit={updateProfile} className="p-2 border border-blue-500 m-2">
                    <div className="font-semibold">Informasi pribadi</div>
                    <div className="p-2">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" className="mt-1 block w-100 input-field" placeholder="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <label htmlFor="username">Username</label>
                        <input type="text" name="username" className="mt-1 block w-100 input-field" placeholder="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" className="mt-1 block w-100 input-field" placeholder="user@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        
                    </div>
                    <button type="submit" className="button">Simpan</button>
                </form>
                <form onSubmit={updatePassword} className="p-2 border border-blue-500 m-2">
                    <div className="font-semibold">Ganti password</div>
                    <div className="p-2">
                        <label htmlFor="current_password">Password sekarang</label>
                        <input type={show_password ? "text" : "password"} name="current_password" className="mt-1 block w-100 input-field"
                            value={current_password}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                        <label htmlFor="new_password">Password baru</label>
                        <input type={show_password ? "text" : "password"} name="new_password" className="mt-1 block w-100 input-field"
                            value={new_password}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <label htmlFor="confirm_password">Konfirmasi Password baru</label>
                        <input type={show_password ? "text" : "password"} name="confirm_password" className="mt-1 block w-100 input-field"
                            value={confirm_password}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                        <input type="checkbox" checked={show_password} onChange={(e) => setShowPassword(e.target.checked)}/>
                            Show passwords
                        </label>
                    </div>
                    <button type="submit" className="button">Simpan</button>
                </form>
                <form onSubmit={updateAvatar} className="p-2 m-2 border border-blue-500">
                    <div className="font-semibold">Avatar</div>
                    <div className="p-2">
                        <label htmlFor="avatar" className="block input-label">Ganti Avatar</label>
                        <input type="file" id="avatar" className="mt-1 block w-50 input-field" accept="image/*"
                            onChange={handleAvatarChange}
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Format JPG, JPEG, PNG. Maksimal 2 MB.
                        </p>
                        {preview && (
                            <div className="flex">
                                <img src={preview} alt="Preview" className="h-16 w-16 object-cover rounded-full" />
                            </div>
                        )}
                        {avatarError && <p className="text-red-500 text-sm">{avatarError}</p>}
                    </div>
                    <button type="submit" className="button">Simpan</button>
                </form>
                
                
            </div>
            
        </div>
    )
}