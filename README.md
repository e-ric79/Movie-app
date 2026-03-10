# Movies App Frontend

A React-based frontend application for browsing and managing movies. This project allows users to view movie cards, navigate between pages, and manage their favorite movies.

## Features

- **Movie Browsing**: Display a collection of movies with detailed cards.
- **Favorites Management**: Add and view favorite movies.
- **Responsive Navigation**: Easy navigation between home and favorites pages.
- **API Integration**: Fetches movie data from an external API.

## Tech Stack

- **React**: ^19.2.0 - UI library for building the user interface.
- **React Router DOM**: ^7.13.1 - For client-side routing.
- **Vite**: ^8.0.0-beta.13 - Build tool for fast development and bundling.
- **ESLint**: For code linting and maintaining code quality.

## Project Structure

```
src/
├── components/
│   ├── MovieCards.jsx    # Component for displaying movie cards
│   └── NavBar.jsx        # Navigation bar component
├── contexts/
│   └── MovieContexts.jsx # Context for managing movie-related state
├── pages/
│   ├── Favourites.jsx    # Favorites page
│   └── HomePage.jsx      # Home page with movie listings
├── services/
│   └── api.js            # API service for fetching movie data
├── css/
│   ├── App.css
│   ├── Favourites.css
│   ├── Home.css
│   ├── index.css
│   ├── MovieCard.css
│   └── NavBar.css
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (default Vite port).

## Available Scripts

- `npm run dev` - Starts the development server with hot reloading.
- `npm run build` - Builds the app for production.
- `npm run lint` - Runs ESLint to check for code issues.
- `npm run preview` - Previews the production build locally.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and commit them.
4. Push to your fork and submit a pull request.

## License

This project is licensed under the MIT License.
