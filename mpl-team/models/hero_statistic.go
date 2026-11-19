package models

type HeroStatistic struct {
	HeroID uint `json:"hero_id"`
	Hero   Hero `json:"hero" gorm:"foreignKey:HeroID"`

	Picks         int `json:"picks"`
	BlueSidePicks int `json:"blue_side_picks"`
	RedSidePicks  int `json:"red_side_picks"`

	Bans        int `json:"bans"`
	PicksOrBans int `json:"picks_or_bans"`

	Wins   int `json:"wins"`
	Losses int `json:"losses"`

	BlueSideWins int `json:"-"`
	RedSideWins  int `json:"-"`

	OverallWinrate  float64 `json:"overall_winrate"`
	BlueSideWinrate float64 `json:"blue_side_winrate"`
	RedSideWinrate  float64 `json:"red_side_winrate"`
}
