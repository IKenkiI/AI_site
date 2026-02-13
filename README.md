# AI Course Project - Interactive Website

A comprehensive, fully-functional web application demonstrating 5 interactive modules for university AI course evaluation.

## 🎯 Project Overview

This project showcases advanced web development skills with **5 fully functional modules**:

1. **Home Module** - Landing page with animated statistics and feature showcase
2. **User Profile** - Complete profile management with localStorage persistence
3. **Data Management Lab** - Interactive data visualization with Chart.js
4. **AI Calculator** - Advanced computational tools (metrics, matrix operations, statistics)
5. **Contact Form** - Validated communication system with submission history

## 🚀 Features

### Technical Features
- ✅ **Persistent Data Storage** - Uses localStorage to save user data across sessions
- ✅ **Dynamic Data Visualization** - Real-time charts using Chart.js library
- ✅ **Form Validation** - Real-time validation with error messages
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
- ✅ **Modern UI/UX** - Cyberpunk-inspired tech aesthetic with smooth animations
- ✅ **Modular Architecture** - Clean separation of concerns (HTML, CSS, JS)
- ✅ **No Backend Required** - Fully client-side application

### Functional Highlights

#### Module 1: Home
- Animated counter statistics
- Feature cards with hover effects
- Call-to-action navigation

#### Module 2: User Profile
- Complete CRUD operations for profile data
- Avatar with initials generation
- Creation and update timestamps
- Save, Load, and Clear functionality

#### Module 3: Data Management
- Add/Delete data entries
- Real-time bar chart visualization
- Data persistence with localStorage
- Sortable data table

#### Module 4: AI Calculator
- **AI Metrics Tab**: Calculate Accuracy, Precision, Recall, F1-Score
- **Matrix Operations Tab**: 2x2 matrix addition, multiplication, determinant
- **Statistics Tab**: Mean, Median, Standard Deviation, Variance

#### Module 5: Contact Form
- Real-time field validation
- Character counter for message
- Submission history (last 5 submissions)
- Error handling and success notifications

## 📁 File Structure

```
project/
│
├── index.html          # Main HTML structure with all 5 modules
├── style.css           # Complete styling with CSS variables and animations
├── script.js           # All JavaScript functionality (900+ lines)
└── README.md           # This file
```

## 🌐 How to Host on GitHub Pages

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in top right → "New repository"
3. Name your repository (e.g., `ai-course-project`)
4. Choose "Public" visibility
5. Click "Create repository"

### Step 2: Upload Files

**Option A: Using GitHub Web Interface**
1. Click "uploading an existing file"
2. Drag and drop all files (index.html, style.css, script.js)
3. Scroll down and click "Commit changes"

**Option B: Using Git Command Line**
```bash
# Navigate to your project folder
cd path/to/your/project

# Initialize git
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: AI Course Project"

# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" in left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Wait 1-2 minutes for deployment

### Step 4: Access Your Website

Your website will be available at:
```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

Example: `https://johnsmith.github.io/ai-course-project/`

## 💻 Local Development

### Running Locally

1. **Simple Method** - Just double-click `index.html` to open in your browser

2. **Using VS Code Live Server** (Recommended)
   - Install "Live Server" extension in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"

3. **Using Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then open: http://localhost:8000
   ```

### Browser Requirements

- Modern browsers (Chrome, Firefox, Safari, Edge)
- JavaScript must be enabled
- localStorage support required

## 🎨 Customization

### Changing Colors

Edit CSS variables in `style.css` (lines 1-20):

```css
:root {
    --primary-color: #00ff88;      /* Main accent color */
    --secondary-color: #0affff;    /* Secondary accent */
    --accent-color: #ff0099;       /* Tertiary accent */
    /* ... more variables ... */
}
```

### Modifying Content

All content can be edited directly in `index.html`:
- Module titles and descriptions
- Form fields and labels
- Feature card content
- Footer text

## 📊 Data Persistence

The application uses localStorage to persist:
- **User Profile Data** - Stored as JSON object
- **Data Management Entries** - Array of data objects
- **Contact Form History** - Last 5 submissions

### Clearing Stored Data

To reset all data:
1. Open browser Developer Tools (F12)
2. Go to "Application" or "Storage" tab
3. Click "Local Storage" → Your domain
4. Click "Clear All"

Or use browser's "Clear browsing data" feature.

## 🎓 For Mentor Evaluation

### Key Points to Demonstrate

1. **Navigation System**
   - Click through all 5 modules
   - Show responsive hamburger menu on mobile

2. **Profile Module**
   - Fill out form and save
   - Refresh page to show persistence
   - Demonstrate clear functionality

3. **Data Management**
   - Add multiple data entries
   - Show real-time chart updates
   - Delete entries and observe changes

4. **Calculator Module**
   - Switch between tabs
   - Show metric calculations with example values
   - Demonstrate matrix operations

5. **Contact Form**
   - Show validation errors
   - Submit valid form
   - Display submission history

### Technical Highlights for Evaluation

- **Clean Code**: Well-commented, organized functions
- **localStorage Integration**: Persistent data across sessions
- **Dynamic Updates**: Real-time UI updates without page refresh
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Works on all device sizes
- **No Dependencies**: Except Chart.js CDN (industry standard)

## 🐛 Troubleshooting

### Chart Not Displaying
- Ensure internet connection (Chart.js loads from CDN)
- Check browser console for errors (F12)

### Data Not Persisting
- Verify localStorage is enabled in browser
- Check browser privacy settings
- Try different browser

### Styles Not Loading
- Confirm all files are in same directory
- Check file names match exactly (case-sensitive)
- Clear browser cache (Ctrl+Shift+Delete)

## 📝 License

This project is created for educational purposes as part of an AI university course.

## 👨‍💻 Developer Notes

### Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties, flexbox, grid
- **Vanilla JavaScript** - ES6+ features, no frameworks
- **Chart.js** - Data visualization library

### Browser Support
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

### Performance
- Lightweight: ~60KB total (uncompressed)
- Fast load time: < 1 second
- Smooth animations: 60fps
- No server required: 100% client-side

## 📞 Support

For questions or issues:
1. Check browser console (F12) for error messages
2. Verify all files are in correct location
3. Test in different browser
4. Clear cache and reload

---

**Created for AI Course Evaluation** | 2025
