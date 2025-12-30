# Profiles Project - Angular 18 Frontend

This is the frontend application for the Profiles Project, built with Angular 18 using modern architecture patterns including standalone components, signals, and reactive forms.

## Features

- **Modern Angular 18**: Uses the latest Angular features including standalone components and signals
- **Responsive Design**: Built with Tailwind CSS for a mobile-first approach
- **Component Architecture**: Clean, modular component structure
- **Routing**: Angular Router with lazy-loaded components
- **Forms**: Reactive forms with validation
- **State Management**: Uses Angular signals for reactive state management

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── landing-page/
│   │   ├── login-page/
│   │   ├── register-page/
│   │   ├── dashboard-page/
│   │   ├── theme-gallery/
│   │   ├── portfolio-builder/
│   │   ├── portfolio-preview/
│   │   └── subscription-page/
│   ├── components/
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss
└── main.ts
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

## Development

### Adding New Components

Components are automatically generated as standalone components. Use the Angular CLI:

```bash
ng generate component pages/new-page
```

### Styling

This project uses Tailwind CSS for styling. Custom styles can be added in the component's `.scss` file or in `src/styles.scss`.

### Routing

Routes are defined in `src/app/app.routes.ts` using lazy loading for better performance.

## Technologies Used

- **Angular 18**: Latest version with standalone components
- **TypeScript**: Strong typing and modern JavaScript features
- **Tailwind CSS**: Utility-first CSS framework
- **Angular Router**: Client-side routing
- **Angular Forms**: Reactive forms with validation
- **Angular Signals**: Modern state management

## Build and Deployment

The application can be built for production using:

```bash
npm run build
```

This will create a `dist/` folder with the production-ready application.

## Contributing

1. Follow Angular style guide
2. Use standalone components
3. Implement proper TypeScript typing
4. Write clean, readable code
5. Test your changes

## License

This project is proprietary software.
