package repositories

import (
	"mpl-team/models"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type TeamFavouriteRepository struct {
	DB *gorm.DB
}

func NewTeamFavouriteRepository(db *gorm.DB) *TeamFavouriteRepository {
	return &TeamFavouriteRepository{DB: db}
}

func (r *TeamFavouriteRepository) Add(
	tx *gorm.DB,
	userID uint,
	teamID uint,
) error {
	favourite := models.TeamFavourite{
		UserID: userID,
		TeamID: teamID,
	}

	return tx.
		Clauses(clause.OnConflict{
			Columns: []clause.Column{
				{Name: "user_id"},
				{Name: "team_id"},
			},
			DoNothing: true,
		}).
		Create(&favourite).Error
}

func (r *TeamFavouriteRepository) Remove(
	userID uint,
	teamID uint,
) error {
	return r.DB.
		Where("user_id = ? AND team_id = ?", userID, teamID).
		Delete(&models.TeamFavourite{}).Error
}

func (r *TeamFavouriteRepository) FindByUserID(
	userID uint,
) ([]models.TeamFavourite, error) {

	var favourites []models.TeamFavourite

	err := r.DB.
		Preload("Team").
		Where("user_id = ?", userID).
		Find(&favourites).Error

	return favourites, err
}
