package services

import "mpl-team/repositories"

type DashboardService struct {
	Repo *repositories.DashboardRepository
}

func NewDashboardService() *DashboardService {
	return &DashboardService{
		Repo: repositories.NewDashboardRepository(),
	}
}

func (s *DashboardService) GetStatistics() (
	repositories.DashboardStatistics,
	error,
) {
	return s.Repo.GetStatistics()
}
