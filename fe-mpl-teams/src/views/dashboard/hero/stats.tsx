import {useState, useEffect} from "react"
import api from "../../../services/axios";
import { useParams } from "react-router-dom";
export default function HeroStats(){
    const [statistics, setStatistics] = useState<HeroStats[]>([]);
    const [tournaments, setTournaments] = useState<Tournament[]>([]);
    const [selectedTournament, setSelectedTournament] = useState("");
    const {slug} = useParams()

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

    interface Tournament {
        id: number,
        name: string,
        start_date: string,
        end_date: string,
        slug: string,
    }

    useEffect(() => {
        document.title = "Dashboard Hero Stats"
        const fetchHeroStats = async() => {
            try {
                const response = await api.get(`tournaments/calc/${selectedTournament}/hero-statistics`);
                setStatistics(response.data.data)
            }catch (error) {
                console.error("Error fetching heroes", error)
            }
        };

        const fetchTournaments = async() => {
            try {
                const response = await api.get("/tournaments")
                setTournaments(response.data.data)
            }catch (error) {
                console.error("error fetching tournaments", error)
            }
        }
        fetchHeroStats();
        fetchTournaments();
    },[selectedTournament])

    return (
        <div>
            <div className="header-title">Hero stats</div>
            <select className="w-80 select-field"
                value={selectedTournament}
                onChange={(e) => setSelectedTournament(e.target.value)}
                >
                <option value="">Pilih Tournament...</option>
                {tournaments.map((tournament) => (
                    
                    <option key={tournament.id} value={tournament.slug}>
                    {tournament.name}
                    </option>
                ))}
            </select>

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
                                    <img src={`http://localhost:8080/${statistic.hero.logo}`} alt={`${statistic.hero.name} logo`} className="w-10 object-cover" />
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
        </div>
    )
}