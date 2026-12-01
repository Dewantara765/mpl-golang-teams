package user

import "mpl-team/models"

type ProfileResponse struct {
	ID       uint            `json:"id"`
	Name     string          `json:"name"`
	Username string          `json:"username"`
	Email    string          `json:"email"`
	Avatar   *string         `json:"avatar"`
	Role     models.UserRole `json:"role"`
}

func ToProfileResponse(user *models.User) ProfileResponse {
	return ProfileResponse{
		ID:       user.ID,
		Name:     user.Name,
		Username: user.Username,
		Email:    user.Email,
		Avatar:   user.Avatar,
		Role:     user.Role,
	}
}
