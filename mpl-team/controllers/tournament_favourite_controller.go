package controllers

import (
	"mpl-team/config"
	"mpl-team/services"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type TournamentFavouriteController struct {
	TournamentFavouriteService *services.TournamentFavouriteService
}

func NewTournamentFavouriteController(
	tournamentFavouriteService *services.TournamentFavouriteService,
) *TournamentFavouriteController {
	return &TournamentFavouriteController{
		TournamentFavouriteService: tournamentFavouriteService,
	}
}

func (c *TournamentFavouriteController) AddFavourite(ctx *gin.Context) {
	userIDValue, exists := ctx.Get("user_id")
	if !exists {
		ctx.JSON(http.StatusUnauthorized, gin.H{
			"message": "User not found",
		})
		return
	}

	userID, ok := userIDValue.(uint)
	if !ok || userID == 0 {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"message": "Invalid user ID",
		})
		return
	}

	// Get tournament ID from URL parameter
	tournamentID, err := strconv.ParseUint(
		ctx.Param("tournamentId"), 10, 64,
	)
	if err != nil || tournamentID == 0 {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid tournament ID",
		})
		return
	}

	err = c.TournamentFavouriteService.Add(config.DB, userID, uint(tournamentID))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "Tournament added to favourites successfully",
	})

}

func (c *TournamentFavouriteController) RemoveFavourite(ctx *gin.Context) {
	userIDValue, exists := ctx.Get("user_id")
	if !exists {
		ctx.JSON(http.StatusUnauthorized, gin.H{
			"message": "User not found",
		})
		return
	}

	userID, ok := userIDValue.(uint)
	if !ok || userID == 0 {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"message": "Invalid user ID",
		})
		return
	}

	tournamentID, err := strconv.ParseUint(
		ctx.Param("tournamentId"), 10, 64,
	)
	if err != nil || tournamentID == 0 {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid tournament ID",
		})
		return
	}

	err = c.TournamentFavouriteService.Remove(userID, uint(tournamentID))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "Tournament removed from favourites successfully",
	})
}

func (c *TournamentFavouriteController) GetFavourites(ctx *gin.Context) {
	userIDValue, exists := ctx.Get("user_id")
	if !exists {
		ctx.JSON(http.StatusUnauthorized, gin.H{
			"message": "User not found",
		})
		return
	}

	userID, ok := userIDValue.(uint)
	if !ok || userID == 0 {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"message": "Invalid user ID",
		})
		return
	}

	favourites, err := c.TournamentFavouriteService.FindByUserID(userID)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"data":    favourites,
		"message": "Favourite tournaments retrieved successfully",
	})
}
