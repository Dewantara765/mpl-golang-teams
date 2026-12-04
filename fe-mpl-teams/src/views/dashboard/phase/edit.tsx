import {useEffect, useState} from "react"
import {toast} from "react-toastify"
import { useNavigate, useParams } from "react-router-dom";
import  api  from "../../../services/axios";
export default function PhaseEdit() {
        const { id } = useParams<{ id: string }>();
        const [name, setName] = useState<string>("")
        const [slug, setSlug] = useState<string>("")
        const [hasStanding, setHasStanding] = useState<boolean>(false)
        const [errors, setErrors] = useState<{name?: string, slug?: string, tournament_id?: string}>({})
        const navigate = useNavigate()
    
        interface Tournament {
            id: number,
            name: string
        }
    useEffect(() => {
        document.title = "Edit Phase"
                

        const fetchPhase = async() => {
            try {
                const response = await api.get(`/phases/${id}`)
                setName(response.data.data.name)
                setSlug(response.data.data.slug)
                setHasStanding(response.data.data.has_standing)
            }catch (error : any) {
                if (error.response && error.response.data && error.response.data.errors) {
                    setErrors(error.response.data.errors)
                }
            }
        };
        fetchPhase()
    },[id])

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = {name, slug, has_standing: hasStanding}
        try {
            await api.put(`/api/admin/phases/${id}`, data, {
                headers: {"Content-Type" : "application/json"},}
            );
            navigate("/dashboard/phase")
            toast.success("Phase updated successfully!")
        } catch (error : any) {
            if (error.response && error.response.data && error.response.data.errors) {
                setErrors(error.response.data.errors)
            }
        }
    }
    return (
        <div className="p-4">
            <p className="text-xl font-semibold">Edit phase page.</p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="flex gap-2 items-center">
                    <label htmlFor="name" className="block input-label">Name</label>
                    <input value={name} type="text" id="name" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setName(e.target.value)} />
                    
                </div>
                
                <div className="flex gap-2 items-center">
                    <label htmlFor="slug" className="block input-label">Slug</label>
                    <input value={slug} type="text" id="slug" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setSlug(e.target.value)} />
                    
                </div>
                <div className="flex gap-2 items-center">
                    <label htmlFor="has_standing" className="block input-label">Has Standing</label>
                    <input type="checkbox" id="has_standing" className="mt-1 block w-50 input-field" 
                    checked={hasStanding}
                    onChange={(e) => setHasStanding(e.target.checked)} />
                </div>
                
                <button type="submit" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Update Phase</button>
            </form>
        </div>
    )
}