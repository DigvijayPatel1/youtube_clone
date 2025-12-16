# YouTube Clone

A modern YouTube clone built with React and Vite, featuring video browsing, playback, and real-time data from the YouTube Data API v3.

## Features

- **Video Feed**: Browse popular videos by category with thumbnails, view counts, and upload times
- **Video Playback**: Watch videos with embedded YouTube player
- **Video Details**: View video statistics (views, likes, comments), channel information, and descriptions
- **Comments Section**: Display real-time comments from YouTube videos
- **Category Navigation**: Filter videos by categories (Music, Sports, Gaming, News, etc.)
- **Responsive Sidebar**: Collapsible sidebar navigation for better mobile experience
- **Relative Timestamps**: Human-readable timestamps using Moment.js

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **YouTube Data API v3** - Video data and metadata
- **Moment.js** - Date formatting
- **ESLint** - Code linting

## Project Structure

```
src/
├── components/
│   ├── navbar/        # Top navigation bar
│   ├── sidebar/       # Category navigation sidebar
│   ├── feed/          # Video grid/feed component
│   ├── playvideo/     # Video player and details
│   └── recommended/   # Recommended videos sidebar
├── Pages/
│   ├── Home/          # Home page with video feed
│   └── Video/         # Video playback page
├── assets/            # Images and icons
├── App.jsx            # Main app component with routing
└── main.jsx           # App entry point
```

## Prerequisites

- Node.js (v14 or higher)
- YouTube Data API v3 key

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/DigvijayPatel1/youtube_clone.git
cd Youtube_Clone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
VITE_API_KEY=your_youtube_api_key_here
```

**Note**: The `.env` file in this repository contains a sample API key. Replace it with your own YouTube Data API v3 key.

#### How to get a YouTube API key:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the YouTube Data API v3
4. Create credentials (API key)
5. Copy the API key to your `.env` file

### 4. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## API Integration

The application uses the YouTube Data API v3 to fetch:

- **Video lists**: Popular videos by category and region
- **Video details**: Title, description, statistics, channel info
- **Channel data**: Channel name, subscriber count, thumbnails
- **Comments**: Video comments with author info and like counts

API quota considerations:
- Each API call consumes quota units
- Monitor your usage in Google Cloud Console
- Consider implementing caching for production use

## Usage

1. **Browse Videos**: The home page displays popular videos from India by default
2. **Filter by Category**: Use the sidebar to filter videos by category (Music, Sports, Gaming, etc.)
3. **Watch Video**: Click on any video thumbnail to open the video player
4. **View Details**: See video statistics, channel info, description, and comments
5. **Toggle Sidebar**: Click the menu icon to collapse/expand the sidebar

## Building for Production

```bash
npm run build
```

The optimized production build will be created in the `dist/` directory.

## Security Note

⚠️ **Important**: Never commit your actual API key to version control. The current `.env` file should be removed from git and added to `.gitignore`. Use `.env.local` for local development.

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is for educational purposes.
