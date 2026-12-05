import  api  from "../../../services/axios"
import { useEffect, useState, useMemo } from "react"

export default function DashboardStandingIndex(){
    const apiUrl = import.meta.env.VITE_API_URL
    const [standings, setStandings] = useState<Standing[]>([])
    const [tournaments, setTournaments] = useState<Tournament[]>([])
    const [selectedTournament, setSelectedTournament] = useState("1");

    const formatGameDiff = (game_diff: number) => {
        let formattedGameDiff;
        if (game_diff >= 1) {
            formattedGameDiff = `+${game_diff}`
        }else {
            formattedGameDiff = game_diff
        }
        return formattedGameDiff;
    }

    const filteredStandings = useMemo(() => {
        return standings.filter(
            (standing) =>
            standing.phase.tournament_id === Number(selectedTournament)
        );
        }, [standings, selectedTournament]);

    interface Standing {
        id : number,
        team : {
            id: number,
            name: string,
            logo: string,
        }
        match_played: number,
        match_win: number,
        match_lose: number,
        game_win: number,
        game_lose: number,
        game_diff: number
        phase : {
            tournament_id: number,
        }
    }

    interface Tournament {
        id: number,
        name: string,
        start_date: string,
        end_date: string,
        slug: string,
    }
    useEffect(() => {
        const fetchStandings = async() => {
            try {
                const response = await api.get("/standings")
                setStandings(response.data.data)
            }catch (error) {
                console.error("error fetching standings", error)
            }
        }

        const fetchTournaments = async() => {
            try {
                const response = await api.get("/tournaments")
                setTournaments(response.data.data)
            }catch (error) {
                console.error("error fetching tournaments", error)
            }
        }
        fetchStandings()
        fetchTournaments()
    },[selectedTournament])
    return (
        <div className="p-4">
            <title>Standings</title>
            <p className="font-bold text-2xl">Standings</p>
            <select
                value={selectedTournament}
                onChange={(e) => setSelectedTournament(e.target.value)}
                >
                {tournaments.map((tournament) => (
                    <option key={tournament.id} value={tournament.id}>
                    {tournament.name}
                    </option>
                ))}
            </select>
            <table className="table-auto border-collapse border border-gray-300 mt-4 p-2">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 px-4 py-2">No</th>
                            <th className="border border-gray-300 px-4 py-2">Team </th>
                            <th className="border border-gray-300 px-4 py-2">MP</th>
                            <th className="border border-gray-300 px-4 py-2">MW-ML</th>
                            <th className="border border-gray-300 px-4 py-2">GW-GL</th>
                            <th className="border border-gray-300 px-4 py-2">GD</th>
                        </tr>

                    </thead>
                    <tbody>
                        {filteredStandings.map((standing, index: number) => {
                            const position = index + 1;

                            let rowClass = "";

                            if (position <= 2) {
                            rowClass = "bg-green-100 hover:bg-green-200";
                            } else if (position > standings.length - 3) {
                            rowClass = "bg-red-100 hover:bg-red-200";
                            } else {
                            rowClass = "bg-white hover:bg-gray-50";
                            }

                        
                        return (
                            <tr key={standing.id} className={rowClass}>
                                <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    <div className="flex gap-2">
                                        <img src={`${apiUrl}/${standing.team.logo}`} alt={standing.team.name} 
                                            className="w-10 h-10 object-contain"/>
                                        <div>{standing.team.name}</div>
                                    </div>
                                    
                                    </td>
                                <td className="border border-gray-300 px-4 py-2">{standing.match_played}</td>
                                <td className="border border-gray-300 px-4 py-2">{standing.match_win}-{standing.match_lose}</td>
                                <td className="border border-gray-300 px-4 py-2">{standing.game_win}-{standing.game_lose}</td>
                                <td className="border border-gray-300 px-4 py-2">{formatGameDiff(standing.game_diff)}</td>

                            </tr>
                        )
                    
                    } )}

                    </tbody>
            </table>
        </div>
    )
}