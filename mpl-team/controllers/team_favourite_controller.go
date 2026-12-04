package controllers

import (
	"mpl-team/config"
	"mpl-team/services"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type TeamFavouriteController struct {
	TeamFavouriteService *services.TeamFavouriteService
}

func NewTeamFavouriteController(
	teamFavouriteService *services.TeamFavouriteService,
) *TeamFavouriteController {
	return &TeamFavouriteController{
		TeamFavouriteService: teamFavouriteService,
	}
}

func (c *TeamFavouriteController) AddFavourite(ctx *gin.Context) {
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

	// Get team ID from URL parameter
	teamID, err := strconv.ParseUint(
		ctx.Param("teamId"), 10, 64,
	)
	if err != nil || teamID == 0 {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid team ID",
		})
		return
	}

	err = c.TeamFavouriteService.Add(config.DB, userID, uint(teamID))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "Team added to favourites successfully",
	})

}

func (c *TeamFavouriteController) RemoveFavourite(ctx *gin.Context) {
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

	teamID, err := strconv.ParseUint(
		ctx.Param("teamId"), 10, 64,
	)
	if err != nil || teamID == 0 {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": "Invalid team ID",
		})
		return
	}

	err = c.TeamFavouriteService.Remove(userID, uint(teamID))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "Team removed from favourites successfully",
	})
}

func (c *TeamFavouriteController) GetFavourites(ctx *gin.Context) {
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

	favourites, err := c.TeamFavouriteService.FindByUserID(userID)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"data":    favourites,
		"message": "Favourite teams retrieved successfully",
	})
}
