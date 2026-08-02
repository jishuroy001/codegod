# Contributing to PhotoShrink 200KB

First off, thank you for considering contributing to PhotoShrink! 🎉

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear descriptive title**
- **Detailed steps to reproduce** the issue
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Browser and version** you're using
- **Operating system**

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide detailed description** of the proposed feature
- **Explain why this enhancement would be useful**
- **List examples** of where this enhancement could be applied

### 🔧 Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** - keep them focused and atomic
3. **Test thoroughly** in multiple browsers if possible
4. **Follow the existing code style**:
   - Use 2 spaces for indentation
   - Use meaningful variable names
   - Add comments for complex logic
   - Keep functions small and focused
5. **Update documentation** if needed
6. **Write a clear commit message**

#### Good Commit Messages

```
Add batch processing feature

- Allow users to upload multiple images at once
- Process images sequentially
- Show progress for each image
```

### 🎨 Code Style Guidelines

**JavaScript:**
- Use `const` and `let`, avoid `var`
- Use arrow functions where appropriate
- Use template literals for strings
- Add JSDoc comments for functions
- Handle errors gracefully

**CSS:**
- Use existing CSS variables
- Follow BEM-like naming where applicable
- Keep specificity low
- Mobile-first responsive design

**HTML:**
- Use semantic HTML elements
- Include ARIA labels for accessibility
- Keep structure clean and well-indented

### 📝 Documentation

- Keep README.md up to date
- Add code comments for complex logic
- Update CHANGELOG.md for notable changes

## Development Setup

1. Clone your fork:
   ```bash
   git clone https://github.com/your-username/photoshrink-200kb.git
   ```

2. Create a branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes and test locally

4. Commit and push:
   ```bash
   git add .
   git commit -m "Your descriptive commit message"
   git push origin feature/your-feature-name
   ```

5. Open a Pull Request

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Code works in Chrome, Firefox, and Safari
- [ ] Mobile responsive design is maintained
- [ ] No console errors
- [ ] Compression still works for JPG, PNG, and WebP
- [ ] UI remains accessible (keyboard navigation, screen readers)
- [ ] Privacy is maintained (no external requests)

## Feature Ideas Welcome

- Batch image processing
- Custom target size selector
- Image cropping before compression
- Preset compression profiles
- Compare original vs compressed side-by-side
- EXIF data preservation option
- PWA/offline capabilities
- Internationalization (i18n)
- Dark mode

## Questions?

Feel free to open an issue with the "question" label or start a discussion.

## Code of Conduct

Be respectful, inclusive, and constructive. We're all here to make something useful together.

---

Thank you for contributing! 💚
