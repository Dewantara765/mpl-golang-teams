package models

import (
	"time"
)

type TournamentFavourite struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	UserID       uint      `gorm:"uniqueIndex:idx_user_tournament" json:"user_id"`
	TournamentID uint      `gorm:"uniqueIndex:idx_user_tournament" json:"tournament_id"`
	CreatedAt    time.Time `json:"created_at"`

	User       User       `gorm:"foreignKey:UserID" json:"user"`
	Tournament Tournament `gorm:"foreignKey:TournamentID" json:"tournament"`
}
