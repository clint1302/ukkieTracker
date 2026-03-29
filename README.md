# ukkieTracker

Mobile app + API for tracking baby feeding entries.

## Project structure

- `backend/` - FastAPI backend
- `frontend/` - React Native (Expo) frontend

## Backend (FastAPI) - start commands

1. Open a terminal in `backend/`
2. Install dependencies:
   - `pip install -r requirements.txt`
3. Start the API server:
   - `uvicorn main:app --reload --host 0.0.0.0 --port 8000`

The backend runs on `http://localhost:8000`.

## Frontend (Expo) - start commands

1. Open a second terminal in `frontend/`
2. Install dependencies:
   - `npm install`
3. Start Expo:
   - `npm start`

Optional platform-specific commands:

- `npm run android`
- `npm run ios`
- `npm run web`

## Run both together

- Start backend first (`backend/`)
- Then start frontend (`frontend/`)
- Keep both terminals running while developing

## Troubleshooting API connection

The frontend API base URL is in `frontend/src/api/client.ts` (`BASE_URL`).

- Android emulator should use `http://10.0.2.2:8000`
- iOS simulator and web can use `http://localhost:8000`
- Physical phone must use your computer's LAN IP, for example `http://192.168.x.x:8000`

If requests fail:

- Confirm backend is running on port `8000`
- Confirm phone and computer are on the same network
- Update `BASE_URL` to your current LAN IP when your network changes
