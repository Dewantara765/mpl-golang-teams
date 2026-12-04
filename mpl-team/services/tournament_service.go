package services

import (
	"errors"
	"fmt"
	"mime/multipart"
	"mpl-team/config"
	apperrors "mpl-team/errors"
	"mpl-team/models"
	"mpl-team/repositories"
	"os"
	"path/filepath"
	"strings"
	"time"

	"gorm.io/gorm"
)

type TournamentService struct {
	TournamentRepository *repositories.TournamentRepository
}

func NewTournamentService(
	tournamentRepository *repositories.TournamentRepository,
) *TournamentService {
	return &TournamentService{
		TournamentRepository: tournamentRepository,
	}
}

func (s *TournamentService) FindTournaments() ([]models.Tournament, error) {
	tournaments, err := s.TournamentRepository.FindAll()
	if err != nil {
		return nil, err
	}
	return tournaments, nil
}

func (s *TournamentService) FindTournamentBySlug(slug string) (*models.Tournament, error) {
	return s.TournamentRepository.FindBySlug(slug)
}

type CreateTournamentInput struct {
	Name      string
	StartDate string
	EndDate   string
	Slug      string
	RegionID  uint
}

func (s *TournamentService) Create(input CreateTournamentInput) (*models.Tournament, error) {

	errors := make(map[string]string)

	// Validasi region
	if _, err := s.TournamentRepository.FindRegionByID(input.RegionID); err != nil {
		errors["region_id"] = "Region not found"
	}

	// Validasi start date
	startDate, err := time.Parse("2006-01-02", input.StartDate)
	if err != nil {
		errors["start_date"] = "Start date must be in YYYY-MM-DD format"
	}

	// Validasi end date
	endDate, err := time.Parse("2006-01-02", input.EndDate)
	if err != nil {
		errors["end_date"] = "End date must be in YYYY-MM-DD format"
	}

	// Validasi rentang tanggal
	if _, startErr := time.Parse("2006-01-02", input.StartDate); startErr == nil {
		if _, endErr := time.Parse("2006-01-02", input.EndDate); endErr == nil {
			if endDate.Before(startDate) {
				errors["end_date"] = "End date must be after or equal to start date"
			}
		}
	}

	if len(errors) > 0 {
		return nil, apperrors.ValidationErrors(errors)
	}

	tournament := &models.Tournament{
		Name:      input.Name,
		StartDate: input.StartDate,
		EndDate:   input.EndDate,
		Slug:      input.Slug,
		RegionID:  input.RegionID,
	}

	if err := s.TournamentRepository.Create(tournament); err != nil {
		return nil, err
	}

	return s.TournamentRepository.FindByID(config.DB, tournament.ID)
}

func (s *TournamentService) Update(
	id uint,
	name string,
	startDate string,
	endDate string,
	slug string,
	regionID uint,
	file *multipart.FileHeader,
) (*models.Tournament, error) {

	// Cari tournament
	tournament, err := s.TournamentRepository.FindByID(config.DB, id)
	if err != nil {
		return nil, err
	}

	name = strings.TrimSpace(name)
	startDate = strings.TrimSpace(startDate)
	endDate = strings.TrimSpace(endDate)
	slug = strings.TrimSpace(slug)

	// Default ke regionID lama

	// Update field jika diisi
	if name != "" {
		tournament.Name = name
	}

	if startDate != "" {
		tournament.StartDate = startDate
	}

	if endDate != "" {
		tournament.EndDate = endDate
	}

	if slug != "" {
		tournament.Slug = slug
	}

	if regionID != 0 {
		region, err := s.TournamentRepository.FindRegionByID(regionID)
		if err != nil {
			return nil, err
		}

		tournament.RegionID = region.ID
	}

	oldLogo := tournament.Logo
	newLogo := ""

	// Upload logo baru jika tersedia
	if file != nil {
		if err := os.MkdirAll("uploads/tournaments", os.ModePerm); err != nil {
			return nil, fmt.Errorf("failed to create upload directory: %w", err)
		}

		newLogo = fmt.Sprintf(
			"uploads/tournaments/%d%s",
			time.Now().UnixNano(),
			filepath.Ext(file.Filename),
		)

		if err := SaveUploadedFile(file, newLogo); err != nil {
			return nil, fmt.Errorf("failed to save logo: %w", err)
		}

		tournament.Logo = newLogo
	}

	// Update database
	if err := s.TournamentRepository.Update(tournament); err != nil {
		if newLogo != "" {
			os.Remove(newLogo)
		}

		return nil, fmt.Errorf("failed to update tournament: %w", err)
	}

	// Hapus logo lama setelah database berhasil
	if newLogo != "" && oldLogo != "" {
		os.Remove(oldLogo)
	}

	return tournament, nil
}

// type UpdateTournamentInput struct {
// 	Name      *string
// 	StartDate *string
// 	EndDate   *string
// 	Slug      *string
// 	RegionID  *uint
// }

// func (s *TournamentService) UpdateTournament(
// 	id uint,
// 	input UpdateTournamentInput,
// ) (*models.Tournament, error) {

// 	tournament, err := s.TournamentRepository.FindByID(config.DB, id)
// 	if err != nil {
// 		return nil, err
// 	}

// 	// Partial update
// 	if input.Name != nil {
// 		tournament.Name = *input.Name
// 	}

// 	if input.StartDate != nil {
// 		tournament.StartDate = *input.StartDate
// 	}

// 	if input.EndDate != nil {
// 		tournament.EndDate = *input.EndDate
// 	}

// 	if input.Slug != nil {
// 		tournament.Slug = *input.Slug
// 	}

// 	// Validasi
// 	validationErrors := make(map[string]string)

// 	startDate, startErr := time.Parse(
// 		"2006-01-02",
// 		tournament.StartDate,
// 	)

// 	endDate, endErr := time.Parse(
// 		"2006-01-02",
// 		tournament.EndDate,
// 	)

// 	if startErr != nil {
// 		validationErrors["start_date"] =
// 			"Start date must be in YYYY-MM-DD format"
// 	}

// 	if endErr != nil {
// 		validationErrors["end_date"] =
// 			"End date must be in YYYY-MM-DD format"
// 	}

// 	if startErr == nil && endErr == nil &&
// 		endDate.Before(startDate) {
// 		validationErrors["end_date"] =
// 			"End date must be after or equal to start date"
// 	}

// 	if len(validationErrors) > 0 {
// 		return nil, apperrors.ValidationErrors(validationErrors)
// 	}

// 	// Update database
// 	if err := s.TournamentRepository.Update(tournament); err != nil {
// 		return nil, err
// 	}

// 	return tournament, nil
// }

func (s *TournamentService) FindPhaseWithMatches(
	tournamentSlug string,
	phaseSlug string,
) (*models.Phase, error) {

	phase, err := s.TournamentRepository.FindPhaseWithMatches(
		tournamentSlug,
		phaseSlug,
	)

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("phase not found")
		}

		return nil, err
	}

	return phase, nil
}
