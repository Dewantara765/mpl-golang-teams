import {useEffect, useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import  api  from '../../../services/axios'
export default function TournamentEdit(){
    const {id} = useParams()
    const navigate = useNavigate()
    const [tournament, setTournament] = useState<[] | null>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [logo, setLogo] = useState<File | null>(null)
    const [regions, setRegions] = useState<Region[]>([]);
    const [region_id, setRegionId] = useState<number>(0);
    const [name, setName]= useState<string>("")
    const [slug, setSlug]= useState<string>("")
    const [start_date, setStartDate]= useState<string>("")
    const [end_date, setEndDate]= useState<string>("")

    interface Region {
        id: number,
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
        document.title = "Tournament Edit"
        const fetchTournament = async () => {
            try {
                const response = await api.get(`/tournaments/db/${id}`)
                setTournament(response.data.data)
                setName(response.data.data.name)
                setSlug(response.data.data.slug)
                setStartDate(response.data.data.start_date)
                setEndDate(response.data.data.end_date)
                setRegionId(response.data.data.region_id)
                setPreview(`http://localhost:8080/${response.data.data.logo}`)
            }catch (error) {
                console.error('Error fetching tournaments:', error);
            }
            
        };

        const fetchRegions = async () => {
            try {
                const response = await api.get("/regions")
                setRegions(response.data.data)
                
                setLogo(`http://localhost:8080/${response.data.data.logo}`)
            } catch (error : any) {
                console.error("Error fetching regions:", error)
            }
        }
        fetchTournament()
        fetchRegions()
    },[slug])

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
            await api.put(`/api/admin/tournaments/${id}`, formData, 
                {headers: {"Content-Type" : "multipart/form-data"},}
            );
            navigate("/dashboard/tournament")
        }catch (error) {
            console.error('Error updating tournaments:', error);
        }

    }
    return (
        <div className="p-4">
            <p className="font-semibold text-xl">Tournament Edit</p>
            <form onSubmit={handleSubmit}  className="mt-4 space-y-4">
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
                    <label htmlFor="startDate" className="block input-label">Start Date</label>
                    <input value={start_date} type="date" id="startDate" className="mt-1 block w-50 input-field " 
                    onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div className="flex gap-2 items-center">
                    <label htmlFor="endDate" className="block input-label">End Date</label>
                    <input value={end_date} type="date" id="endDate" className="mt-1 block w-50 input-field" 
                    onChange={(e) => setEndDate(e.target.value)} />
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
                
                <button type="submit" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Update Tournament</button>
            </form>
        </div>
    )
}