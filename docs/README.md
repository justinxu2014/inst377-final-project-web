# Ticketify App

We integrate Spotify and Ticketmaster to allow you to automatically retrieve events based on your most liked artists.

Our app is build for modern browsers only and has limited mobile support at the time of release.

You can find our deployed application here: https://inst-377-final-project-xi.vercel.app

## API

This is a 2 part application with a separate repository for frontend and backend.

Our API can be found at https://github.com/justinxu2014/inst377-final-project-api.


# Developers Manual

## Local Development

1. Install dependencies using `npm` command.
2. Create a .env file in the root directory with the following variables.
    ```json
    VITE_API_URL="Your API URL"
    VITE_SPOTIFY_CLIENT_ID ="Your Spotify Client ID"
    VITE_SPOTIFY_URI="Your Spotify URI"
    ```
2. Start development server using `npm run dev-host` command.
3. View app in browser on http://127.0.0.1:5173 or at the specified url.

## Deployment

1. Create optimized production build using `npm run build` command
2. Serve the dist folder on your deployment platform of choice.

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.\
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm run dev-host`

Runs the app in the development mode.\
Open [http://127.0.0.1:5173](http://127.0.0.1:5173) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `dist` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run preview`

Runs the build in the dist folder

## Known Bugs and Roadmap

### Ticketmaster API Rate limits

Currently the Ticketmaster API only permits 5000 requests per day. This number once reached, will limit the functionality of our application for 24 hrs.

### Lack of Rate Limiting For Our Own API

Currently there is no logic built in to prevent spamming the "Get Events" button. This can lead to large quantities of API calls. Please don't test this.

### Unconfigured ESlint

Currently ESlint is not fully configured in this project which may lead to syntax errors slipping through the cracks. This will be added in a future patch.
