package services

import (
	"errors"
	"mpl-team/models"
	"mpl-team/repositories"

	"gorm.io/gorm"
)

type TeamFavouriteService struct {
	TeamFavouriteRepository *repositories.TeamFavouriteRepository
	TeamRepository          *repositories.TeamRepository
	UserRepository          *repositories.UserRepository
}

func NewTeamFavouriteService(
	teamFavouriteRepository *repositories.TeamFavouriteRepository,
	teamRepository *repositories.TeamRepository,
	userRepository *repositories.UserRepository,
) *TeamFavouriteService {
	return &TeamFavouriteService{
		TeamFavouriteRepository: teamFavouriteRepository,
		TeamRepository:          teamRepository,
		UserRepository:          userRepository,
	}
}

func (s *TeamFavouriteService) Add(tx *gorm.DB, userID uint, teamID uint) error {
	if userID == 0 {
		return errors.New("user ID tidak valid")
	}

	if teamID == 0 {
		return errors.New("team ID tidak valid")
	}

	team, err := s.TeamRepository.FindByID(tx, teamID)
	if err != nil {
		return err
	}

	if team == nil {
		return errors.New("team tidak ditemukan")
	}

	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return err
	}

	if user == nil {
		return errors.New("user tidak ditemukan")
	}

	return s.TeamFavouriteRepository.Add(tx, userID, teamID)
}

func (s *TeamFavouriteService) Remove(userID uint, teamID uint) error {
	if userID == 0 {
		return errors.New("user ID tidak valid")
	}

	if teamID == 0 {
		return errors.New("team ID tidak valid")
	}

	team, err := s.TeamRepository.FindByID(s.TeamFavouriteRepository.DB, teamID)
	if err != nil {
		return err
	}
	if team == nil {
		return errors.New("team tidak ditemukan")
	}

	user, err := s.UserRepository.FindByID(s.TeamFavouriteRepository.DB, userID)
	if err != nil {
		return err
	}
	if user == nil {
		return errors.New("user tidak ditemukan")
	}

	return s.TeamFavouriteRepository.Remove(userID, teamID)
}

func (s *TeamFavouriteService) FindByUserID(userID uint) ([]models.TeamFavourite, error) {
	if userID == 0 {
		return nil, errors.New("user ID tidak valid")
	}

	user, err := s.UserRepository.FindByID(s.TeamFavouriteRepository.DB, userID)
	if err != nil {
		return nil, err
	}

	if user == nil {
		return nil, errors.New("user tidak ditemukan")
	}

	favourites, err := s.TeamFavouriteRepository.FindByUserID(userID)
	if err != nil {
		return nil, err
	}

	return favourites, nil
}
