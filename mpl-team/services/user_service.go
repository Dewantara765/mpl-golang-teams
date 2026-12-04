package services

import (
	"errors"
	"fmt"
	"log"
	"mime/multipart"
	userdto "mpl-team/dto/user"
	"mpl-team/models"
	"mpl-team/repositories"
	"os"
	"path/filepath"
	"strings"
	"time"

	"golang.org/x/crypto/bcrypt"

	"gorm.io/gorm"
)

type UserService struct {
	UserRepository *repositories.UserRepository
}

func NewUserService(
	userRepository *repositories.UserRepository,
) *UserService {
	return &UserService{
		UserRepository: userRepository,
	}
}

func (s *UserService) GetProfile(tx *gorm.DB, userID uint) (*models.User, error) {
	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (s *UserService) UpdateProfile(
	tx *gorm.DB,
	userID uint,
	input userdto.UpdateProfileInput,
) (*models.User, error) {

	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return nil, err
	}

	// Validasi username
	existingUsername, err := s.UserRepository.FindByUsername(input.Username)

	if err == nil && existingUsername.ID != userID {
		return nil, errors.New("username already exists")
	}

	if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	// Validasi email
	existingEmail, err := s.UserRepository.FindByEmail(input.Email)

	if err == nil && existingEmail.ID != userID {
		return nil, errors.New("email already exists")
	}

	if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	user.Name = input.Name
	user.Username = input.Username
	user.Email = input.Email

	if err := s.UserRepository.Update(user); err != nil {
		return nil, err
	}

	return user, nil
}

func (s *UserService) UpdateAvatar(
	tx *gorm.DB,
	userID uint,
	file *multipart.FileHeader,
) (*models.User, error) {

	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return nil, err
	}

	if file == nil {
		return nil, errors.New("avatar file is required")
	}

	// Validasi ukuran maksimal 2 MB
	if file.Size > 2*1024*1024 {
		return nil, errors.New("avatar size must not exceed 2 MB")
	}

	// Validasi ekstensi
	ext := strings.ToLower(filepath.Ext(file.Filename))

	allowedExtensions := map[string]bool{
		".jpg":  true,
		".jpeg": true,
		".png":  true,
		".webp": true,
	}

	if !allowedExtensions[ext] {
		return nil, errors.New("invalid avatar format")
	}

	// Buat direktori uploads
	if err := os.MkdirAll("uploads/avatars", os.ModePerm); err != nil {
		return nil, fmt.Errorf("failed to create upload directory: %w", err)
	}

	oldAvatar := user.Avatar

	// Generate nama file baru
	newAvatar := fmt.Sprintf(
		"uploads/avatars/%d%s",
		time.Now().UnixNano(),
		ext,
	)

	// Simpan file baru
	if err := SaveUploadedFile(file, newAvatar); err != nil {
		return nil, fmt.Errorf("failed to save avatar: %w", err)
	}

	user.Avatar = &newAvatar

	// Update database
	if err := s.UserRepository.Update(user); err != nil {
		os.Remove(newAvatar)
		return nil, fmt.Errorf("failed to update user: %w", err)
	}

	// jangan hapus avatar default atau avatar yang sama dengan yang baru
	if oldAvatar != nil &&
		*oldAvatar != "" &&
		*oldAvatar != "uploads/avatars/default.png" {

		if err := os.Remove(*oldAvatar); err != nil && !os.IsNotExist(err) {
			log.Printf("failed to remove old avatar: %v", err)
		}
	}

	return user, nil
}

func (s *UserService) UpdatePassword(
	tx *gorm.DB,
	userID uint,
	currentPassword string,
	newPassword string,
	confirmPassword string,
) error {

	// 1. Cari user
	user, err := s.UserRepository.FindByID(tx, userID)
	if err != nil {
		return err
	}

	// 2. Validasi password lama
	err = bcrypt.CompareHashAndPassword(
		[]byte(user.Password),
		[]byte(currentPassword),
	)

	if err != nil {
		return errors.New("password saat ini salah")
	}

	// 3. Validasi password baru
	if newPassword != confirmPassword {
		return errors.New("konfirmasi password tidak cocok")
	}

	// 4. Pastikan password baru berbeda
	if currentPassword == newPassword {
		return errors.New("password baru harus berbeda")
	}

	// 5. Hash password baru
	hashedPassword, err := bcrypt.GenerateFromPassword(
		[]byte(newPassword),
		bcrypt.DefaultCost,
	)
	if err != nil {
		return err
	}

	// 6. Update password
	return s.UserRepository.UpdatePassword(
		userID,
		string(hashedPassword),
	)
}
