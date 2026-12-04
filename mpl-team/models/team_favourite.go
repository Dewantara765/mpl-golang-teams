package models

import (
	"time"
)

type TeamFavourite struct {
	ID        uint `gorm:"primaryKey" json:"id"`
	UserID    uint `gorm:"uniqueIndex:idx_user_team" json:"user_id"`
	TeamID    uint `gorm:"uniqueIndex:idx_user_team" json:"team_id"`
	CreatedAt time.Time

	User User `gorm:"foreignKey:UserID" json:"user"`
	Team Team `gorm:"foreignKey:TeamID" json:"team"`
}
