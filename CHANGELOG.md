# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-08-02

### Added
- Initial release of PhotoShrink 200KB
- Client-side image compression to under 200 KB
- Support for JPG, PNG, and WebP output formats
- Drag and drop file upload
- Real-time compression progress indicator
- Before/after preview comparison
- Smart quality optimization using binary search algorithm
- Automatic dimension resizing when needed
- Fully responsive design for mobile, tablet, and desktop
- Privacy-focused: all processing happens in browser
- Works offline after initial load
- Accessibility features (ARIA labels, keyboard navigation)
- Clean, modern UI with custom fonts (Manrope, DM Mono)

### Technical Details
- Pure vanilla JavaScript (ES6+)
- HTML5 Canvas API for image processing
- CSS Grid and Flexbox for responsive layout
- No external dependencies or frameworks
- Target file size: 200 KB
- Up to 18 compression iterations for optimal results
- Supports images with transparency (PNG)

---

## Future Releases

### [Unreleased]

#### Planned Features
- Batch processing for multiple images
- Custom target size selector
- Image cropping tool
- Dark mode toggle
- PWA support for better offline experience
- EXIF data preservation option
- Internationalization (multiple languages)
- Quality comparison slider
- Save user preferences to localStorage

---

**Note:** This changelog will be updated with each new release.
