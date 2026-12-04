package services

import (
	"errors"
	"mpl-team/models"
	"mpl-team/repositories"

	"gorm.io/gorm"
)

type TournamentFavouriteService struct {
	TournamentFavouriteRepository *repositories.TournamentFavouriteRepository
	TournamentRepository          *repositories.TournamentRepository
	UserRepository                *repositories.UserRepository
}

func NewTournamentFavouriteService(
	tournamentFavouriteRepository *repositories.TournamentFavouriteRepository,
	tournamentRepository *repositories.TournamentRepository,
	userRepository *repositories.UserRepository,
) *TournamentFavouriteService {
	return &TournamentFavouriteService{
		TournamentFavouriteRepository: tournamentFavouriteRepository,
		TournamentRepository:          tournamentRepository,
		UserRepository:                userRepository,
	}
}

func (s *TournamentFavouriteService) Add(tx *gorm.DB, userID uint, tournamentID uint) error {
	if userID == 0 {
		return errors.New("user ID tidak valid")
	}

	if tournamentID == 0 {
		return errors.New("tournament ID tidak valid")
	}

	tournament, err := s.TournamentRepository.FindByID(tx, tournamentID)
	if err != nil {
		return err
	}

	if tournament == nil {
		return errors.New("tournament tidak ditemukan")
	}

	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return err
	}

	if user == nil {
		return errors.New("user tidak ditemukan")
	}

	return s.TournamentFavouriteRepository.Add(tx, userID, tournamentID)
}

func (s *TournamentFavouriteService) Remove(userID uint, tournamentID uint) error {
	if userID == 0 {
		return errors.New("user ID tidak valid")
	}

	if tournamentID == 0 {
		return errors.New("tournament ID tidak valid")
	}

	tournament, err := s.TournamentRepository.FindByID(s.TournamentFavouriteRepository.DB, tournamentID)
	if err != nil {
		return err
	}
	if tournament == nil {
		return errors.New("tournament tidak ditemukan")
	}

	user, err := s.UserRepository.FindByID(s.TournamentFavouriteRepository.DB, userID)
	if err != nil {
		return err
	}
	if user == nil {
		return errors.New("user tidak ditemukan")
	}

	return s.TournamentFavouriteRepository.Remove(userID, tournamentID)
}

func (s *TournamentFavouriteService) FindByUserID(userID uint) ([]models.TournamentFavourite, error) {
	if userID == 0 {
		return nil, errors.New("user ID tidak valid")
	}

	user, err := s.UserRepository.FindByID(s.TournamentFavouriteRepository.DB, userID)
	if err != nil {
		return nil, err
	}

	if user == nil {
		return nil, errors.New("user tidak ditemukan")
	}

	favourites, err := s.TournamentFavouriteRepository.FindByUserID(userID)
	if err != nil {
		return nil, err
	}

	return favourites, nil
}
