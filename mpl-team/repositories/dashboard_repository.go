package repositories

import (
	"mpl-team/config"

	"gorm.io/gorm"
)

type DashboardRepository struct {
	DB *gorm.DB
}

func NewDashboardRepository() *DashboardRepository {
	return &DashboardRepository{
		DB: config.DB,
	}
}

type DashboardStatistics struct {
	Tournaments int64 `json:"tournaments"`
	Phases      int64 `json:"phases"`
	Events      int64 `json:"events"`
	Matches     int64 `json:"matches"`
	Games       int64 `json:"games"`
}

func (r *DashboardRepository) GetStatistics() (
	DashboardStatistics,
	error,
) {
	var stats DashboardStatistics

	queries := []struct {
		table string
		count *int64
	}{
		{"tournaments", &stats.Tournaments},
		{"phases", &stats.Phases},
		{"events", &stats.Events},
		{"matches", &stats.Matches},
		{"games", &stats.Games},
	}

	for _, q := range queries {
		if err := r.DB.
			Table(q.table).
			Count(q.count).Error; err != nil {
			return stats, err
		}
	}

	return stats, nil
}
