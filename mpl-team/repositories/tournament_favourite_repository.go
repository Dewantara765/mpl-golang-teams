package repositories

import (
	"mpl-team/models"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type TournamentFavouriteRepository struct {
	DB *gorm.DB
}

func NewTournamentFavouriteRepository(db *gorm.DB) *TournamentFavouriteRepository {
	return &TournamentFavouriteRepository{DB: db}
}

func (r *TournamentFavouriteRepository) Add(
	tx *gorm.DB,
	userID uint,
	tournamentID uint,
) error {
	favourite := models.TournamentFavourite{
		UserID:       userID,
		TournamentID: tournamentID,
	}

	return tx.
		Clauses(clause.OnConflict{
			Columns: []clause.Column{
				{Name: "user_id"},
				{Name: "tournament_id"},
			},
			DoNothing: true,
		}).
		Create(&favourite).Error
}

func (r *TournamentFavouriteRepository) Remove(
	userID uint,
	tournamentID uint,
) error {
	return r.DB.
		Where("user_id = ? AND tournament_id = ?", userID, tournamentID).
		Delete(&models.TournamentFavourite{}).Error
}

func (r *TournamentFavouriteRepository) FindByUserID(
	userID uint,
) ([]models.TournamentFavourite, error) {

	var favourites []models.TournamentFavourite

	err := r.DB.
		Preload("Tournament").
		Where("user_id = ?", userID).
		Find(&favourites).Error

	return favourites, err
}
