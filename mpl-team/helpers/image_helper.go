package helpers

import (
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"path/filepath"
	"strings"
)

func ValidateImage(file *multipart.FileHeader, maxSize int64) error {
	if file == nil {
		return nil
	}

	// 1. Validate extension
	ext := strings.ToLower(filepath.Ext(file.Filename))

	allowedExtensions := map[string]bool{
		".jpg":  true,
		".jpeg": true,
		".png":  true,
		".webp": true,
	}

	if !allowedExtensions[ext] {
		return fmt.Errorf("file must be JPG, JPEG, PNG, or WEBP")
	}

	// 2. Validate MIME
	src, err := file.Open()
	if err != nil {
		return err
	}
	defer src.Close()

	buffer := make([]byte, 512)

	n, err := src.Read(buffer)
	if err != nil && err != io.EOF {
		return err
	}

	mimeType := http.DetectContentType(buffer[:n])

	allowedMimeTypes := map[string]bool{
		"image/jpeg": true,
		"image/png":  true,
		"image/webp": true,
	}

	if !allowedMimeTypes[mimeType] {
		return fmt.Errorf("file must be a valid image")
	}

	// 3. Validate size
	if file.Size > maxSize {
		return fmt.Errorf("file size must not exceed %.0f MB",
			float64(maxSize)/(1024*1024))
	}

	return nil
}
