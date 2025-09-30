# Portfolio Builder

A modern, responsive web application for creating beautiful portfolios with real-time preview and customization options.

## 🚀 Features

### Core Functionality
- **Dynamic Form Editor**: Input personal details, skills, experience, projects, education, certifications, and social links
- **Live Preview**: Real-time updates as you type with instant visual feedback
- **Section Toggle**: Enable/disable portfolio sections before finalizing
- **Theme Customization**: Choose from multiple color schemes and font families
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Export & Sharing
- **PDF Export**: Download your portfolio as a professional PDF document
- **Shareable Links**: Generate links to share your portfolio online
- **Local Storage**: Automatically saves your progress locally

### Built With
- **React 18** with Hooks (useState, useEffect, useContext)
- **React Router DOM** for navigation between editor and preview pages
- **Tailwind CSS** for modern, responsive styling
- **Vite** for fast development and building
- **jsPDF & html2canvas** for PDF generation

## 🎨 Design Features

### Editor Page
- Form-based layout with tabbed navigation
- Sidebar with section toggles and theme options
- Real-time validation and user feedback
- Image upload support for profile pictures

### Preview Page  
- Professional two-column layout
- Left column: Profile info, contact details, skills, social links
- Right column: Experience, projects, education, certifications
- Print-friendly styling
- Theme-aware color schemes

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Usage

### Getting Started
1. Navigate to the Editor page (default route)
2. Fill in your personal information in the "Personal Info" tab
3. Add your skills, experience, and projects using the respective tabs
4. Use the sidebar to toggle sections on/off
5. Customize theme colors and fonts
6. Click "Preview Portfolio" to see the final result

### Customization Options
- **Colors**: Blue, Green, Purple, Red, Indigo, Pink
- **Fonts**: Inter, Roboto, Poppins  
- **Font Sizes**: Small, Medium, Large
- **Sections**: Toggle any section on/off

### Export Options
- **PDF Download**: Click "Export as PDF" in preview mode
- **Share Link**: Copy portfolio URL to clipboard
- **Print**: Use browser print function for physical copies

## 🏗️ Project Structure

```
portfolio-builder/
├── public/
│   ├── vite.svg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── PersonalInfoForm.jsx
│   │   ├── SkillsForm.jsx
│   │   ├── ExperienceForm.jsx
│   │   ├── ProjectsForm.jsx
│   │   ├── EducationForm.jsx
│   │   ├── CertificationsForm.jsx
│   │   ├── SocialLinksForm.jsx
│   │   └── Sidebar.jsx
│   ├── context/
│   │   └── PortfolioContext.jsx
│   ├── pages/
│   │   ├── EditorPage.jsx
│   │   └── PreviewPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎯 Key Components

### PortfolioContext
Global state management using React Context API with localStorage persistence.

### Form Components
- **PersonalInfoForm**: Basic contact info and professional summary
- **SkillsForm**: Skills with proficiency levels and visual progress bars
- **ExperienceForm**: Work history with dates and descriptions
- **ProjectsForm**: Project portfolio with links and technologies
- **EducationForm**: Academic background and achievements
- **CertificationsForm**: Professional certifications and credentials
- **SocialLinksForm**: Social media and professional links

### Pages
- **EditorPage**: Tabbed interface for data input with sidebar
- **PreviewPage**: Professional portfolio layout with export options

## 🎨 Styling & Themes

The application uses Tailwind CSS with custom theme system:
- Dynamic color schemes applied via CSS classes
- Responsive grid layouts
- Print-optimized styling
- Custom font integration
- Mobile-first design approach

## 📄 Data Persistence

- **LocalStorage**: Automatically saves all portfolio data, theme settings, and section toggles
- **Real-time Sync**: Changes are immediately persisted and restored on page reload
- **Export Formats**: PDF generation with professional formatting

## 🔧 Technical Details

### State Management
- React Context API for global state
- useState hooks for local component state  
- useEffect hooks for side effects and persistence

### Routing
- React Router DOM for SPA navigation
- Protected routes and navigation guards
- Dynamic route-based rendering

### Performance
- Optimized re-renders with proper dependency arrays
- Lazy loading and code splitting ready
- Efficient bundle size with Vite

## 🚀 Deployment

The application is ready for deployment on platforms like:
- Vercel
- Netlify  
- GitHub Pages
- Any static hosting service

Build the project with `npm run build` and deploy the `dist` folder.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- Built with React and Vite for modern development experience
- Styled with Tailwind CSS for rapid UI development
- PDF generation powered by jsPDF and html2canvas
- Google Fonts integration for typography options