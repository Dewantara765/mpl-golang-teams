import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../../services/axios"
export default function HeroStats(){
    const apiUrl = import.meta.env.VITE_API_URL
    const {slug} = useParams()
    const [statistics, setStatistics] = useState<HeroStats[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [tournament, setTournament] = useState<Tournament | null>(null);
    const [sort, setSort] = useState<string>("picks");
    const [order, setOrder] = useState<string>("desc")

    interface Tournament {
        id: number;
        name: string;
        start_date: string;
        end_date: string;
        
    }

    interface HeroStats {
        "hero_id" : number,
        "hero" : {
            "name": string,
            "logo" : string,
        },
        "picks": number,
        "blue_side_picks": number,
        "red_side_picks": number,
        "bans": number,
        "picks_or_bans": number,
        "wins": number,
        "losses": number,
        "overall_winrate": number,
        "blue_side_winrate": number,
        "red_side_winrate": number
    }

    useEffect(() => {
        document.title = "Hero Stats"
        const fetchHeroStats = async() => {
            try {
                setLoading(true)
                const response = await api.get(`tournaments/calc/${slug}/hero-statistics?sort=${sort}&order=${order}`);
                setStatistics(response.data.data.heroes)
            }catch (error) {
                console.error("Error fetching heroes", error)
            }finally {
                setLoading(false)
            }
        };

        const fetchTournament = async () => {
            try {
                setLoading(true)
                const response = await api.get(`/tournaments/slug/${slug}`);
                setTournament(response.data.data);
            } catch (error) {
                console.error('Error fetching tournament:', error);
            } finally {
                setLoading(false)
            }
        };
        
        fetchTournament();

        fetchHeroStats();
    },[slug, sort, order])
    return (
        <div className="p-4">
            <div className="header-title">Statistik Hero {tournament?.name}</div>
            <div>Diurutkan secara default berdasarkan pick dan secara Descending</div>
            <div className="flex gap-3">
                <div>
                    <p className="font-bold">Urutkan</p>
                    <select className="w-40 select-field" value={sort} onChange={(e) => setSort(e.target.value)}>
                        <option value="">Pilih ...</option>
                        <option value="name">Nama Hero</option>
                        <option value="picks">Pick</option>
                        <option value="bans">Ban</option>
                        <option value="picks_or_bans">Pick atau Ban</option>
                        <option value="winrate">Winrate Overall</option>
                    </select>
                </div>
                <div>
                    <p className="font-bold">Dari</p>
                    <select className="w-40 select-field" value={order} onChange={(e) => setOrder(e.target.value)}>
                        <option value="">Pilih ...</option>
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
            </div>
            {loading ? <div>Loading...</div> :
            <table className="table-auto border-collapse border border-gray-300 mt-4 p-2">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 px-4 py-2">No</th>
                            <th className="border border-gray-300 px-4 py-2">Name</th>
                            <th className="border border-gray-300 px-4 py-2">Picks</th>
                            <th className="border border-gray-300 px-4 py-2">Bans</th>
                            <th className="border border-gray-300 px-4 py-2">Overall WR</th>
                            <th className="border border-gray-300 px-4 py-2">Picks or Bans</th>
                            <th className="border border-gray-300 px-4 py-2">Blue side Picks</th>
                            <th className="border border-gray-300 px-4 py-2">Blue side WR</th>
                            <th className="border border-gray-300 px-4 py-2">Red side Picks</th>
                            <th className="border border-gray-300 px-4 py-2">Red side WR</th>
                        </tr>

                    </thead>
                    <tbody>
                        {statistics.map((statistic, index : number)=> (
                            <tr key={index}>
                                <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    <div className="flex gap-2">
                                    <img src={`${apiUrl}/${statistic.hero.logo}`} alt={`${statistic.hero.name} logo`} className="w-10 object-cover" />
                                    <div>{statistic.hero.name}</div>
                                    </div></td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.picks}</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.bans}</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.overall_winrate.toFixed(2)}%</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.picks_or_bans}</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.blue_side_picks}</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.blue_side_winrate.toFixed(2)}%</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.red_side_picks}</td>
                                <td className="border border-gray-300 px-4 py-2">{statistic.red_side_winrate.toFixed(2)}%</td>
                            </tr>
                        )

                        )}
                    </tbody>
                </table>
            }
        </div>
    )
}