import { useEffect, useState } from "react";
import api from "../../services/axios";
import FavouriteComponent from "../../components/Favourite";

export default function FavouritePage() {
    const [teams, setTeams] = useState([]);
    const [tournaments, setTournaments] = useState([]);

    interface TeamFavourite {
        id: number;
        team_id: number;
        name: string;
        logo: string;
    }

    interface TournamentFavourite {
        id: number;
        tournament_id: number;
        name: string;
    }

    useEffect(() => {
        document.title = "Favourite Page";
        const fetchFavouriteTeams = async () => {
            try {
                const response = await api.get("/api/teams/favourites");
                setTeams(response.data.data);
            } catch (error) {
                console.error("Error fetching favourite teams:", error);
            }
        };

        const fetchFavouriteTournaments = async () => {
            try {
                const response = await api.get("/api/tournaments/favourites");
                setTournaments(response.data.data);
            } catch (error) {
                console.error("Error fetching favourite tournaments:", error);
            }
        };

        fetchFavouriteTeams();
        fetchFavouriteTournaments();
    }, []);
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Favourite Page</h1>
            <FavouriteComponent
                teams={teams}
                tournaments={tournaments}
                onRemoveTeam={(id) => console.log("Remove team with id:", id)}
                onRemoveTournament={(id) => console.log("Remove tournament with id:", id)}
            />
        </div>
    );
}
        