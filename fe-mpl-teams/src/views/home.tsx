import { useState, useEffect } from 'react'
import api from '../services/axios'
import { getPaginationPages } from '../../utils/pagination'
import { useSearchParams } from 'react-router-dom'
import Pagination from '../components/Pagination'
export default function Home() {
    interface Team {
        id: number
        name: string
        short_name: string
        logo: string
    }
    const apiUrl = import.meta.env.VITE_API_URL
    const [teams, setTeams] = useState<Team[]>([])
    const [totalPage, setTotalPage] = useState(0);
    const [page, setPage] = useState(1);
    const pages = getPaginationPages(page, totalPage);
    const [sort, setSort] = useState<string>("id");
    const [order, setOrder] = useState<string>("asc");
    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState<string>("")
    const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        document.title = "Team Index"
        try {
            const fetchTeams = async () => {
            const page = searchParams.get("page") || "1";
            const sort = searchParams.get("sort") || "id";
            const order = searchParams.get("order") || "asc";
                const response = await api.get("/teams", {
                    params: {
                        search: search,
                        page,
                        sort,
                        order,
                    }
                })
                setPage(Number(page))
                setSort(sort)
                setOrder(order)
                setTeams(response.data.data)
                setTotalPage(response.data.total_pages)
            }
            fetchTeams()
        } catch (error) {
            console.error("Error fetching teams:", error)
        }
    }, [searchParams, page, sort, order, debouncedSearch])

    return (
    <div className="md:flex flex-col p-4">
                <div className="flex">
                    <label htmlFor="name" className="mx-4">Search</label>
                    <input value={search} type="text" id="name" className="mt-1 block w-50 input-field" 
                    placeholder="Search team..."
                    onChange={(e) => setSearch(e.target.value)} />
                </div>

    <div className="flex flex-wrap justify-center">
        {teams.map((team) => (
        <div key={team.id} className="w-full md:w-1/6 mx-4 my-4 flex flex-col text-blue-500 items-center border border-gray-300 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
            <img src={`${apiUrl}/${team.logo}`} alt={team.name} />
            <h2 className="text-lg font-bold justify-center">{team.short_name}</h2>
        </div>
    ))}
    </div>
    <Pagination page={page} total_pages={totalPage} pages={pages} order={order} baseUrl="/"/>
    </div>
    
    
)

}