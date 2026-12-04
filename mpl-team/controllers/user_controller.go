package controllers

import (
	"errors"
	"mpl-team/config"
	userdto "mpl-team/dto/user"
	apperrors "mpl-team/errors"
	"mpl-team/services"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type UserController struct {
	UserService *services.UserService
}

func NewUserController(
	userService *services.UserService,
) *UserController {
	return &UserController{
		UserService: userService,
	}
}

func (c *UserController) GetProfile(ctx *gin.Context) {
	userID := ctx.GetUint("user_id")
	profile, err := c.UserService.GetProfile(config.DB, userID)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{
		"message": "Profile retrieved successfully",
		"data":    userdto.ToProfileResponse(profile),
	})
}

func (c *UserController) UpdateProfile(ctx *gin.Context) {
	userID := ctx.GetUint("user_id")

	var input userdto.UpdateProfileInput

	if err := ctx.ShouldBindJSON(&input); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	profile, err := c.UserService.UpdateProfile(config.DB, userID, input)

	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "Profile updated successfully",
		"data":    userdto.ToProfileResponse(profile),
	})
}

func (c *UserController) UpdateAvatar(ctx *gin.Context) {
	userID := ctx.GetUint("user_id")

	file, err := ctx.FormFile("avatar")
	if err != nil {
		file = nil
	}

	profile, err := c.UserService.UpdateAvatar(config.DB, userID, file)

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			ctx.JSON(http.StatusNotFound, gin.H{
				"error": "User not found",
			})
			return
		}

		if validationErrors, ok := err.(apperrors.ValidationErrors); ok {
			ctx.JSON(http.StatusBadRequest, gin.H{
				"errors": validationErrors,
			})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{
			"errors": map[string]string{
				"avatar": "Failed to update avatar",
			},
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"data": userdto.ToProfileResponse(profile),
	})
}

func (c *UserController) UpdatePassword(ctx *gin.Context) {
	userID := ctx.GetUint("user_id")

	if userID == 0 {
		ctx.JSON(http.StatusUnauthorized, gin.H{
			"message": "User tidak ditemukan",
		})
		return
	}

	var req userdto.UpdatePasswordInput

	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": "Input tidak valid",
		})
		return
	}

	err := c.UserService.UpdatePassword(
		config.DB,
		userID,
		req.CurrentPassword,
		req.NewPassword,
		req.ConfirmPassword,
	)

	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{
			"message": err.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "Password berhasil diperbarui",
	})
}
