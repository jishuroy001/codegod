# PhotoShrink 200KB 📸

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.ecma-international.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> **Compress images to under 200 KB directly in your browser - No server uploads, fully client-side processing**

PhotoShrink is a privacy-focused, browser-based image compression tool that helps you reduce photo file sizes to meet common upload requirements (like government forms, job applications, and profile pictures) without compromising too much on quality.

![PhotoShrink Screenshot](screenshot.png)

## ✨ Features

- 🔒 **100% Private** - All processing happens in your browser. Images never leave your device
- 🎯 **Smart Compression** - Automatically finds the best quality/size balance to stay under 200 KB
- 🖼️ **Multiple Formats** - Export as JPG, PNG, or WebP
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🚀 **No Installation** - Just open and use - no software to download
- 📤 **Drag & Drop** - Simply drag your photo or click to upload
- ⚡ **Fast Processing** - Real-time compression with live preview
- 🎨 **Clean UI** - Modern, intuitive interface with progress indicators
- 🌐 **Works Offline** - Once loaded, works without internet connection

## 🚀 Live Demo

[Try PhotoShrink Now](https://yourusername.github.io/photoshrink-200kb) *(Replace with your GitHub Pages URL)*

## 📖 How It Works

PhotoShrink uses the HTML5 Canvas API to:
1. Load your image in the browser
2. Resize dimensions intelligently if needed
3. Adjust compression quality iteratively
4. Find the optimal balance to stay under 200 KB
5. Let you download the compressed image

**Technical Approach:**
- Uses binary search algorithm to find optimal quality settings
- Progressively reduces dimensions if file size target isn't met
- Supports transparency preservation for PNG images
- Maximum of 18 compression attempts to ensure fast processing

## 🛠️ Installation & Usage

### Option 1: Direct Use (Recommended)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/photoshrink-200kb.git
   cd photoshrink-200kb
   ```

2. **Open `index.html` in your browser** - That's it! No build process needed.

### Option 2: Deploy to GitHub Pages

1. Fork this repository
2. Go to Settings → Pages
3. Select the branch (usually `main`) and folder (`/root` or `/docs`)
4. Your site will be live at `https://yourusername.github.io/photoshrink-200kb`

### Option 3: Local Server (Optional)

If you prefer running a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
photoshrink-200kb/
├── index.html          # Main HTML structure
├── script.js           # Core compression logic
├── styles.css          # Styling and responsive design
├── README.md           # Project documentation
├── LICENSE             # MIT License
├── .gitignore          # Git ignore rules
└── screenshot.png      # Project screenshot (optional)
```

## 🎯 Use Cases

Perfect for:
- Government form submissions (passport, visa applications)
- Job application portals
- Profile picture uploads with size limits
- Document verification uploads
- University/college applications
- Social media where file size matters
- Email attachments

## 🔧 Technical Details

### Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ Opera 47+

### Technologies Used

- **HTML5 Canvas API** - Image manipulation and rendering
- **Vanilla JavaScript (ES6+)** - No frameworks or dependencies
- **CSS Grid & Flexbox** - Responsive layout
- **Google Fonts** - Manrope and DM Mono typography

### Key Configuration

```javascript
const TARGET_BYTES = 200 * 1000;      // 200 KB target
const MAX_START_DIMENSION = 2600;     // Max initial dimension
const MIN_DIMENSION = 160;            // Minimum dimension allowed
```

You can modify these constants in `script.js` to change the compression behavior.

## 🎨 Customization

### Change Target File Size

Edit the `TARGET_BYTES` constant in `script.js`:

```javascript
const TARGET_BYTES = 500 * 1000; // Change to 500 KB
```

### Modify Color Scheme

Edit CSS variables in `styles.css`:

```css
:root {
  --ink: #17221b;
  --green: #b9f46b;
  --orange: #ff9b5c;
  /* Modify as needed */
}
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Ideas for Contributions

- Add batch processing for multiple images
- Support for more image formats (AVIF, HEIC)
- Advanced editing features (crop, rotate)
- Different target sizes (100 KB, 500 KB, 1 MB presets)
- Localization/internationalization
- Dark/light theme toggle

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Font families from [Google Fonts](https://fonts.google.com/)
- Inspired by the need for privacy-respecting image compression tools
- Built with ❤️ for everyone who needs to compress photos quickly

## ⚠️ Limitations

- Works best with photos (not recommended for screenshots with text)
- Very large images (>10 MB) may take longer to process
- PNG compression is lossless, so may require more aggressive resizing
- Browser memory limits apply for extremely large images

## 📞 Support

If you encounter any issues or have questions:
- 🐛 [Open an issue](https://github.com/yourusername/photoshrink-200kb/issues)
- 💬 [Start a discussion](https://github.com/yourusername/photoshrink-200kb/discussions)
- ⭐ Star this repo if you find it useful!

## 🗺️ Roadmap

- [ ] Batch processing support
- [ ] Custom target size selector
- [ ] Image quality comparison slider
- [ ] Save preferences locally
- [ ] PWA support for offline use
- [ ] EXIF data preservation option
- [ ] Image cropping tool

---

**Made with 💚 by [AMAN MEENA](https://github.com/jishuroy001)**

If this tool helped you, consider giving it a ⭐ on GitHub!
