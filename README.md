# Ember Routes - Travel Agency Website

A modern, feature-rich travel agency website built with React, offering seamless booking experiences for tours, accommodations, and travel destinations.

## 🌟 Features

### Core Functionality
- **Destination Explorer**: Browse and discover amazing travel destinations
- **Tour Packages**: Curated tour packages with detailed itineraries
- **Accommodation Booking**: Hotel search and booking with filters and amenities
- **Blog Section**: Travel stories, tips, and destination guides
- **Contact & Booking**: Integrated email service for inquiries and bookings
- **Client Gallery**: Showcase of travel experiences and testimonials

### User Experience
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Premium animations and page transitions
- **Performance Optimized**: Fast loading times with lazy loading and code splitting
- **SEO Friendly**: Optimized for search engines with proper meta tags
- **Accessibility**: WCAG compliant with screen reader support

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Dinidu2003/Ember-Routes.git

# Navigate to project directory
cd Ember-Routes

# Install dependencies
npm install
```

### Development

**On Windows:**
```powershell
.\start-dev.ps1
```

**On macOS/Linux:**
```bash
./start-dev.sh
```

Or use npm directly:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `build/` directory.

## 📁 Project Structure

```
travel-agency-website/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── About/       # About page components
│   │   ├── Accommodation/  # Hotel & accommodation
│   │   ├── Blog/        # Blog components
│   │   ├── Contact/     # Contact forms
│   │   ├── Destination/ # Destination pages
│   │   ├── Tour/        # Tour packages
│   │   └── ui/          # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── styles/          # Global styles
│   └── utils/           # Utility functions
└── docs/                # Documentation files
```

## 🛠️ Technologies Used

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Email Service**: EmailJS
- **Build Tool**: Create React App
- **Performance**: React lazy loading, code splitting

## 📧 Email Configuration

The website uses EmailJS for contact forms and booking inquiries. To set up:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Set up email templates
3. Configure environment variables

See [EMAILJS_SETUP_GUIDE.md](EMAILJS_SETUP_GUIDE.md) for detailed instructions.

## 📚 Documentation

- [Architecture Diagram](ARCHITECTURE_DIAGRAM.md) - System architecture overview
- [Performance Guide](PERFORMANCE_GUIDE.md) - Performance optimization strategies
- [Accessibility & SEO](ACCESSIBILITY_SEO_GUIDE.md) - Best practices
- [Blog Documentation](BLOG_DOCUMENTATION.md) - Blog system guide
- [EmailJS Setup](EMAILJS_SETUP_GUIDE.md) - Email configuration

## 🎨 Key Features Breakdown

### Accommodation System
- Advanced search and filtering
- Hotel cards with amenities
- Detailed hotel pages
- Booking integration

### Blog Platform
- Category-based organization
- Featured posts
- Related articles
- Social sharing

### Performance Optimizations
- Image lazy loading
- Code splitting
- Font optimization
- Resource preloading
- Performance monitoring

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Dinidu2003**
- GitHub: [@Dinidu2003](https://github.com/Dinidu2003)

## 🙏 Acknowledgments

- Built with Create React App
- Styled with Tailwind CSS
- Icons and UI components from various open-source libraries

---

**Made with ❤️ for travelers around the world**
