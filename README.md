# GitHub Copilot Dev Days - Event Website

A modern, responsive landing page for the GitHub Copilot Dev Days event featuring a dark blue theme with AI-inspired design elements.

## 📁 Project Structure

```
DevDay/
├── index.html              # Main HTML file with event content
├── css/
│   └── styles.css         # Complete styling with dark blue theme
├── js/
│   └── script.js          # Interactive functionality and animations
├── assets/
│   └── images/            # Directory for images and media
└── README.md              # This file
```

## 🎨 Design Features

### Color Scheme (Dark Blue Theme)

- **Primary Dark**: #0D1B2A
- **Primary Blue**: #1B3A57
- **Accent Blue**: #0077B6
- **Light Blue**: #00B4D8
- **Secondary Color**: #90E0EF
- **Background**: #081B2F

### Key Components

1. **Header/Navigation**
   - Sticky navigation with smooth scroll
   - Responsive hamburger menu
   - Active link highlighting on scroll

2. **Hero Section**
   - Eye-catching gradient backgrounds
   - Floating animated cards
   - Call-to-action buttons
   - Smooth animations on load

3. **About Section**
   - 3-column grid of event highlights
   - Global reach, educational focus, community building

4. **Features Section**
   - 6-feature card grid
   - Hover animations and transitions
   - Numbered feature cards with icons

5. **Registration Form**
   - Clean, modern form design
   - Form validation
   - Success notifications
   - Responsive layout

6. **Footer**
   - Social media links
   - Copyright information
   - Minimal but professional design

## 🚀 Features

### Interactive Elements

- Smooth scroll navigation
- Animated transitions and hover effects
- Responsive hamburger menu for mobile
- Form submission with validation
- Success notification system
- Floating card animations
- Intersection Observer for scroll animations

### Responsive Design

- Mobile-first responsive layout
- Breakpoints: 768px and 480px
- Touch-friendly interface
- Adapts perfectly to all screen sizes

### Accessibility

- Semantic HTML structure
- ARIA labels for icons
- Keyboard navigation support
- Focus states for form inputs
- High contrast with dark theme

### Performance

- CSS custom properties for easy theming
- Optimized animations and transitions
- Efficient event listeners
- Minimal JavaScript footprint
- Font Awesome CDN for icons

## 🎯 Sections Overview

### 1. Hero Section

- Main event title and subtitle
- Event description
- Register and Learn More buttons
- Floating animated feature cards

### 2. About Section

Three key value propositions:

- **Global Reach**: Connect with developers worldwide
- **Educational**: Comprehensive workshops and hands-on sessions
- **Community**: Network and collaborate with fellow developers

### 3. Features Section

Six event highlights:

1. Live Workshops - Interactive sessions on Copilot
2. Expert Panels - Industry leaders discussion
3. Hands-On Labs - Practical experience across IDEs
4. Networking - Connect with professionals
5. Certification - Earn recognition
6. Exclusive Resources - Premium learning materials

### 4. Register Section

Simple registration form for event attendance

- Name input
- Email input
- Experience level selection
- Form validation and success message

## 💻 How to Use

### Opening the Website

1. Open a terminal and navigate to the project directory:

   ```bash
   cd /Users/marshal/Desktop/DevDay
   ```

2. Open `index.html` in your web browser:

   ```bash
   open index.html
   ```

   Or double-click the `index.html` file in Finder

3. Alternatively, use a local server:

   ```bash
   # Using Python 3
   python3 -m http.server 8000

   # Then visit http://localhost:8000 in your browser
   ```

### Using with Live Server (VSCode)

1. Install the "Live Server" extension for VSCode
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Page automatically updates on file changes

## 🔧 Customization

### Change Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
  --primary-dark: #0d1b2a;
  --accent-blue: #0077b6;
  --light-blue: #00b4d8;
  /* ... other variables ... */
}
```

### Add New Sections

1. Add HTML to `index.html`
2. Create corresponding CSS in `css/styles.css`
3. Add JavaScript interactions in `js/script.js` if needed

### Update Content

- Modify event information in the HTML sections
- Update images in `assets/images/` folder
- Change form fields and validation as needed

### Links and External Resources

All Font Awesome icons are loaded from CDN:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
```

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Event Information

**GitHub Copilot Dev Days** is a global learning event designed to:

- Introduce developers to GitHub Copilot
- Showcase AI-powered development capabilities
- Provide hands-on experience across multiple IDEs
- Build community among developers worldwide
- Offer professional development and certification

### Key Features of the Event:

- **Live Workshops**: Learn from experts in real-time
- **Interactive Labs**: Get hands-on experience
- **Expert Panels**: Discuss trends and best practices
- **Networking**: Connect with developers globally
- **Certification**: Prove your expertise
- **Resources**: Access exclusive learning materials

## 📧 Contact & Support

For event information, registration issues, or general questions:

- Visit: https://github.com/github-copilot
- Email: support@github.com
- Follow: @github on social media

## 📄 License

This website template is created for the GitHub Copilot Dev Days event. Feel free to modify and use as needed.

## ✨ Version History

**v1.0** (March 2026)

- Initial launch
- Dark blue theme implementation
- Responsive design
- Interactive features
- Registration system

---

**Happy Coding! 🚀**
Built with ❤️ for the GitHub Copilot Dev Days community
