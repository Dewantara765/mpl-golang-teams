package controllers

import (
	"net/http"

	"mpl-team/services"

	"github.com/gin-gonic/gin"
)

type DashboardController struct {
	Service *services.DashboardService
}

func NewDashboardController() *DashboardController {
	return &DashboardController{
		Service: services.NewDashboardService(),
	}
}

func (c *DashboardController) GetStatistics(ctx *gin.Context) {
	stats, err := c.Service.GetStatistics()

	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"message": "Failed to retrieve dashboard statistics",
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"data": stats,
	})
}
