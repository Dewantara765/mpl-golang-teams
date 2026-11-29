import { useEffect, useState } from "react"
import { Trophy, Layers, CalendarDays, Sword, Gamepad2 } from "lucide-react"
import api from "../../../services/axios"
export default function DashboardHome(){
    interface Count {
        tournaments: number,
        phases: number,
        events: number,
        matches: number,
        games: number,
    }

    const [count, setCount] = useState<Count | null>(null)

    useEffect(() => {
        document.title = "Dashboard Home"
        const fetchData = async() => {
            try {
                const response = await api.get("/dashboard/statistics")
                setCount(response.data.data)
            }catch (error) {
                console.error("error fetching counts", error)
            }
        }
        fetchData()
    },[])
    return (
        <div>
            <div className="sub-header-title">Dashboard Home</div>
            {count ?  
            <div className="grid grid-cols-3 gap-4">
                <div className="p-2 rounded border-red-500 border">
                    <div className="flex justify-between">
                        <div>Tournaments</div>
                        <div><Trophy size={16} /></div>
                    </div>
                    <div className="text-2xl font-bold">{count.tournaments}</div>
                    <div className="text-xs">Jumlah tournaments</div>
                </div>
                <div className="p-2 rounded border-red-500 border">
                    <div className="flex justify-between">
                        <div>Phases</div>
                        <div><Layers size={16} /></div>
                    </div>
                    <div className="text-2xl font-bold">{count.phases}</div>
                    <div className="text-xs">Jumlah phases</div>
                </div>
                <div className="p-2 rounded border-red-500 border">
                    <div className="flex justify-between">
                        <div>Events</div>
                        <div><CalendarDays size={16} /></div>
                    </div>
                    <div className="text-2xl font-bold">{count.events}</div>
                    <div className="text-xs">Jumlah events</div>
                </div>
                <div className="p-2 rounded border-red-500 border">
                    <div className="flex justify-between">
                        <div>Matches</div>
                        <div><Sword size={16} /></div>
                    </div>
                    <div className="text-2xl font-bold">{count.matches}</div>
                    <div className="text-xs">Jumlah matches</div>
                </div>
                <div className="p-2 rounded border-red-500 border">
                    <div className="flex justify-between">
                        <div>Games</div>
                        <div><Gamepad2 size={16} /></div>
                    </div>
                    <div className="text-2xl font-bold">{count.games}</div>
                    <div className="text-xs">Jumlah games</div>
                </div>
            </div>
            :
            
            <div>Tidak ada data...</div>}
        </div>
    )
}