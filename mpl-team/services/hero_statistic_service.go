package services

import (
	"mpl-team/models"
	"mpl-team/repositories"
	"sort"
	"strings"
)

type HeroStatisticService struct {
	GameRepository *repositories.GameRepository
}

func NewHeroStatisticService(
	gameRepository *repositories.GameRepository,
) *HeroStatisticService {
	return &HeroStatisticService{
		GameRepository: gameRepository,
	}
}

type HeroStatisticResponse struct {
	TotalGames int                    `json:"total_games"`
	Heroes     []models.HeroStatistic `json:"heroes"`
}

func (s *HeroStatisticService) Calculate(
	tournamentSlug string,
	sortBy string,
	order string,
) (*HeroStatisticResponse, error) {

	allowedSort := map[string]bool{
		"name":          true,
		"picks":         true,
		"bans":          true,
		"picks_or_bans": true,
		"winrate":       true,
	}

	if !allowedSort[sortBy] {
		sortBy = "picks"
	}

	if order != "asc" && order != "desc" {
		order = "desc"
	}

	games, err := s.GameRepository.FindByTournamentSlug(
		tournamentSlug,
	)

	if err != nil {
		return nil, err
	}

	totalGames := len(games)

	stats := make(map[uint]*models.HeroStatistic)

	for _, game := range games {

		if game.WinnerTeamID == nil {
			continue
		}

		for _, draft := range game.HeroDrafts {

			if _, exists := stats[draft.HeroID]; !exists {
				stats[draft.HeroID] = &models.HeroStatistic{
					HeroID: draft.HeroID,
					Hero:   draft.Hero,
				}
			}

			stat := stats[draft.HeroID]

			// Ban
			if draft.Type == "ban" {
				stat.Bans++
				stat.PicksOrBans++
				continue
			}

			// Pick
			if draft.Type != "pick" {
				continue
			}

			stat.Picks++
			stat.PicksOrBans++

			// Tentukan side berdasarkan FirstPickTeamID
			isBlueSide := draft.TeamID == game.FirstPickTeamID

			if isBlueSide {
				stat.BlueSidePicks++
			} else {
				stat.RedSidePicks++
			}

			// Periksa pemenang game
			if draft.TeamID == *game.WinnerTeamID {
				stat.Wins++

				if isBlueSide {
					stat.BlueSideWins++
				} else {
					stat.RedSideWins++
				}
			} else {
				stat.Losses++
			}
		}
	}

	// Hitung winrate
	result := make([]models.HeroStatistic, 0, len(stats))

	for _, stat := range stats {

		if stat.Picks > 0 {
			stat.OverallWinrate =
				float64(stat.Wins) / float64(stat.Picks) * 100
		}

		if stat.BlueSidePicks > 0 {
			stat.BlueSideWinrate =
				float64(stat.BlueSideWins) /
					float64(stat.BlueSidePicks) * 100
		}

		if stat.RedSidePicks > 0 {
			stat.RedSideWinrate =
				float64(stat.RedSideWins) /
					float64(stat.RedSidePicks) * 100
		}

		result = append(result, *stat)
	}

	sort.SliceStable(result, func(i, j int) bool {
		var a, b float64

		switch sortBy {
		case "name":
			nameA := strings.ToLower(result[i].Hero.Name)
			nameB := strings.ToLower(result[j].Hero.Name)

			if nameA == nameB {
				return result[i].HeroID < result[j].HeroID
			}

			if order == "desc" {
				return nameA > nameB
			}

			return nameA < nameB

		case "picks":
			a = float64(result[i].Picks)
			b = float64(result[j].Picks)

		case "bans":
			a = float64(result[i].Bans)
			b = float64(result[j].Bans)

		case "picks_or_bans":
			a = float64(result[i].PicksOrBans)
			b = float64(result[j].PicksOrBans)

		case "winrate":
			a = result[i].OverallWinrate
			b = result[j].OverallWinrate
		}

		if a == b {
			return result[i].HeroID < result[j].HeroID
		}

		if order == "desc" {
			return a > b
		}

		return a < b
	})

	return &HeroStatisticResponse{
		TotalGames: totalGames,
		Heroes:     result,
	}, nil
}
