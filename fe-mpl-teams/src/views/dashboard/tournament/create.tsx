import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import  api  from "../../../services/axios"

export default function TournamentCreate() {
    const [name, setName]= useState<string>("")
    const [slug, setSlug]= useState<string>("")
    const [start_date, setStartDate]= useState<string>("")
    const [end_date, setEndDate]= useState<string>("")
    const [regions, setRegions] = useState<Region[]>([])
    const [region_id, setRegionId] = useState<number>(0);
    const [logo, setLogo] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [errors, setErrors] = useState<{name?: string, slug?: string, start_date?: string, end_date?: string}>({})
    const navigate = useNavigate()

    interface Region {
        id : number,
        name: string,
    }

    const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] 
        if (file) {
            setLogo(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    useEffect(() => {
        document.title = "Create Tournament"

        const fetchRegions = async () => {
            try {
                const response = await api.get("/regions")
                setRegions(response.data.data)
            } catch (error : any) {
                console.error("Error fetching regions:", error)
            }
        }
        fetchRegions()
    },[])
    
    const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData()
        formData.append("name", name)
        formData.append("slug", slug)
        formData.append("start_date", start_date)
        formData.append("end_date", end_date)
        formData.append("region_id", region_id?.toString() || "")
        if (logo) {
            formData.append("logo", logo)
        }
        try {
            await api.post("/api/admin/tournaments", formData, 
                {headers: {"Content-Type" : "multipart/form-data"},}
            );
            navigate("/dashboard/tournament")
        } catch (error : any) {
            if (error.response && error.response.data && error.response.data.errors) {
                setErrors(error.response.data.errors)
            }
        }
    }

    return (
        <div className="p-4">
            <p className="text-xl font-semibold">Add tournament page.</p>
            <form onSubmit={handleSubmit}   className="mt-4 space-y-4">
                <div className="flex gap-2 items-center">
                    <label htmlFor="name" className="block w-40 input-label">Name</label>
                    <input value={name} type="text" id="name" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setName(e.target.value)} />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>
                <div className="flex gap-2 items-center">
                    <label htmlFor="slug" className="block w-40 input-label">Slug</label>
                    <input value={slug} type="text" id="slug" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setSlug(e.target.value)} />
                    {errors.slug && <p className="text-red-500 text-sm">{errors.slug}</p>}
                </div>
                
                <div className="flex gap-2 items-center">
                    <label htmlFor="startDate" className="block w-40 input-label">Start Date</label>
                    <input value={start_date} type="date" id="startDate" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setStartDate(e.target.value)} />
                    {errors.start_date && <p className="text-red-500 text-sm">{errors.start_date}</p>}
                </div>
                
                <div className="flex gap-2 items-center">
                    <label htmlFor="endDate" className="block w-40 input-label">End Date</label>
                    <input value={end_date} type="date" id="endDate" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setEndDate(e.target.value)} />
                    {errors.end_date && <p className="text-red-500 text-sm">{errors.end_date}</p>}
                </div>
                <div className="flex gap-2 items-center">
                    <label htmlFor="region" className="block w-40 text-md font-medium text-gray-700">Region</label>
                    <select name="region" id="region" value={region_id} className="w-80 border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    onChange={(e) => setRegionId(Number(e.target.value))}>
                        <option value="">Pilih Region..</option>
                    {regions.map((region) => (
                        <option key={region.id} value={region.id}>{region.name}</option>
                    ))}
                    
                    </select>
                </div>
                <div className="flex gap-2 items-center">
                    <label htmlFor="logo" className="block input-label">Logo</label>
                    <input type="file" id="logo" className="mt-1 block w-50 input-field" accept="image/*"
                    onChange={handleLogoChange} />
                </div>
                {preview && (
                    <div className="flex">
                        <img src={preview} alt="Preview" className="max-h-32 max-w-32 object-contain" />
                    </div>
                )}
                
                
                <button type="submit" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Add Tournament</button>
            </form>
        </div>
    )
}