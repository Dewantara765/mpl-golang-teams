
import { useState } from "react";

interface TeamFavourite {
    id: number;
    team_id: number;
    team: {
        id: number;
        name: string;
        logo: string;
    };
}

interface TournamentFavourite {
    id: number;
    tournament_id: number;
    tournament: {
        id: number;
        name: string;
        logo: string;
    };
}

interface FavouriteProps {
    teams: TeamFavourite[];
    tournaments: TournamentFavourite[];
    onRemoveTeam: (id: number) => void;
    onRemoveTournament: (id: number) => void;
}

const FavouriteComponent = ({ teams, tournaments , onRemoveTeam, onRemoveTournament }: FavouriteProps) => {
    const apiUrl = import.meta.env.VITE_API_URL
    const [activeTab, setActiveTab] = useState("teams");

    const tabs = [
        { id: "teams", label: "Teams", count: teams.length },
        {
            id: "tournaments",
            label: "Tournaments",
            count: tournaments.length
        }
    ];

    const activeData =
        activeTab === "teams" ? teams : tournaments;

    const handleRemove = (id : number) => {
        if (activeTab === "teams") {
            onRemoveTeam(id);
        } else {
            onRemoveTournament(id);
        }
    };

    return (
        <div className="space-y-6">

            {/* Tabs */}
            <div className="flex border-b">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-3 font-medium border-b-2 ${
                            activeTab === tab.id
                                ? "border-blue-500 text-blue-500"
                                : "border-transparent text-gray-500"
                        }`}
                    >
                        {tab.label}
                        <span className="ml-2 text-sm">
                            ({tab.count})
                        </span>
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="space-y-3">
                {activeData.length > 0 ? (
                    activeData.map((item) => {
                        const name = activeTab === "teams" ? item.team.name : item.tournament.name;

                        const logo = activeTab === "teams" ? item.team.logo : item.tournament.logo; // Tournaments might not have a logo
                        
                        return (
                        <div
                            key={item.id}
                            className="flex items-center justify-between p-4 border rounded-lg"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={`${apiUrl}/${logo}`}
                                    alt={name}
                                    className="w-12 h-12 object-contain"
                                />

                                <div>
                                    <h3 className="font-semibold">
                                        {name}
                                    </h3>
                                </div>
                            </div>

                            <button
                                onClick={() => handleRemove(item.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    )
                })
                ) : (
                    <div className="text-center py-12 text-gray-500">
                        <p>No favourite {activeTab} found.</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default FavouriteComponent;
