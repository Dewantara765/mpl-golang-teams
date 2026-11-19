package controllers

import (
	"errors"
	"mpl-team/services"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type HeroStatisticController struct {
	service services.HeroStatisticService
}

func NewHeroStatisticController(
	service services.HeroStatisticService,
) *HeroStatisticController {
	return &HeroStatisticController{
		service: service,
	}
}

func (c *HeroStatisticController) CalculateBySlug(ctx *gin.Context) {
	slug := ctx.Param("slug")
	sort := ctx.DefaultQuery("sort", "picks")
	order := ctx.DefaultQuery("order", "desc")

	result, err := c.service.Calculate(slug, sort, order)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			ctx.JSON(http.StatusNotFound, gin.H{
				"error": "Tournament not found",
			})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to retrieve tournament",
		})
		return

	}
	ctx.JSON(http.StatusOK, gin.H{"data": result})

}
