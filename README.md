# Quiz-1&2-Datastalgo-Tuazon

## Quick Start (recommended — Windows PowerShell)

Follow these tested steps. Run the **backend first** in its own terminal, then the frontend in a separate terminal.

1) Clone the repository

```powershell
git clone https://github.com/Maxwell-Tuazon/Quiz-1-Datastalgo-Tuazon.git
cd "Quiz-1&2-Datastalgo-Tuazon"
```

2) Backend (Django REST API) — new terminal

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit backend/.env and set SECRET_KEY and add your frontend origin to CORS_ALLOWED_ORIGINS (e.g. http://localhost:3000)
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py runserver 0.0.0.0:8000
```

Optional: seed demo products (if you want fresh seed data)

```powershell
# If a management command is present
.\venv\Scripts\python.exe manage.py seed_products
# Or load the JSON fixture
.\venv\Scripts\python.exe manage.py loaddata api/seed_products.json
```

3) Frontend (React) — separate terminal

```powershell
cd ..
# Create frontend .env in the project root with the backend API base URL
Set-Content -Path .env -Value "REACT_APP_API_URL=http://localhost:8000/api/"

npm install
npm start
```

Notes:
- The frontend will fetch from the API at the value of `REACT_APP_API_URL`. Using a project-root `.env` is the simplest way in this repo.
- If the frontend cannot reach the backend, ensure `CORS_ALLOWED_ORIGINS` in `backend/.env` includes `http://localhost:3000` and the backend is running on port 8000.
- If you need to bind the backend to all interfaces (e.g. for testing from other devices), use `runserver 0.0.0.0:8000` as shown above.

## Quick Start — Windows (PowerShell)

Follow these exact commands in PowerShell for the fastest setup (backend first):

```powershell
# Clone (if you haven't already)
git clone https://github.com/Maxwell-Tuazon/Quiz-1-Datastalgo-Tuazon.git
cd "Quiz-1-Datastalgo-Tuazon"

# Backend (use a new terminal window)
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit backend/.env: set SECRET_KEY and set CORS_ALLOWED_ORIGINS=http://localhost:3000
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py runserver 0.0.0.0:8000

# Frontend (in a separate terminal)
cd ..
Set-Content -Path .env -Value "REACT_APP_API_URL=http://localhost:8000/api/"
npm install
npm start
```

Notes and quick tips:
- The repo includes a seeded `backend/db.sqlite3` so migrations may be a no-op — running `migrate` is safe and fast.
- If the frontend can't reach the backend, ensure `CORS_ALLOWED_ORIGINS` in `backend/.env` includes `http://localhost:3000`.
- If `localhost` refuses to connect, try `http://127.0.0.1:8000/api/` or bind Django to `0.0.0.0:8000` as above.

## Troubleshooting

- Confirm required versions: Node v16+ (18 recommended), npm, Python 3.10+.
- Check processes and ports (PowerShell):

```powershell
netstat -ano | findstr ":8000"
netstat -ano | findstr ":3000"
```

- On Windows you can run both servers as background jobs (PowerShell):

```powershell
Start-Job -Name DjangoServer -ScriptBlock {cd .\backend; .\venv\Scripts\python.exe manage.py runserver 0.0.0.0:8000}
Start-Job -Name Frontend -ScriptBlock {npm start}
Get-Job
```

- If you see CORS errors, add the frontend origin to `CORS_ALLOWED_ORIGINS` in `backend/.env` and restart the backend.
- If `npm start` shows deprecation warnings, they are harmless for development; the app should still compile and run on http://localhost:3000.


Notes:
- **Backend-first**: The frontend is configured to fetch product data from the Django REST API at the `REACT_APP_API_URL` environment variable. Ensure the backend (`manage.py runserver`) is running on `http://localhost:8000` before opening the frontend.
- **Static fallback**: `src/products.js` contains static seed/demo data. The app will use the backend API when `REACT_APP_API_URL` is set; `src/products.js` is only a local fallback for demo or offline use.
- **Node**: This project uses `react-scripts` and was developed against recent Node.js versions. Use Node.js 16+ or 18+ for best compatibility.
- If you need to build for production, run `npm run build`.

## Project Overview & Background

This project is a simple React frontend for a small computer store called **A & F** (Philippines). The app provides a basic product listing, product view page, and product detail pages.

Chosen business justification
- **Business**: A & F — a computer store in the Philippines.
- **Current online presence**: The store currently does NOT have a full website. They maintain a Facebook page and a Google Sheets document for inventory/price lists.
- **Problems observed**:
  - The Facebook page lacks a complete product listing and structured product information (specs, images, SKUs, availability).
  - The Google Sheet provided by the store has incomplete product details and is not optimized for browsing; it is not user-friendly for customers.
  - The Google Sheet has copy-paste disabled and makes it difficult for users or staff to transfer information.
  - No centralized, searchable, or browsable storefront exists; this limits customer reach and creates friction for purchasing decisions.

Reasons for rehaul / why a website is needed
- A proper website will provide:
  - A complete, searchable product catalogue with images and detailed specs.
  - Better SEO and discoverability compared to a Facebook-only presence.
  - A more professional presentation to build customer trust.
  - Easier internal management and updates (or foundation to integrate with a backend inventory system later).

## Routes Included

The app uses `react-router-dom` and includes the following routes (see `src/App.js`):

- **`/`** : Home — `src/screens/HomeScreen.jsx` — Displays featured products, banners, or introductory content.
- **`/products`** : Product View — `src/screens/ProductView.jsx` — Shows the full product catalogue and filtering/listing.
- **`/product/:id`** : Product Detail — `src/screens/ProductDetail.jsx` — Shows product specifications, images, and details for a single product.

Components of note:
- `src/components/Header.jsx` — Navigation and site header.
- `src/components/Footer.jsx` — Site footer.
- `src/components/Product.jsx` — Product card used in lists.
- `src/components/Rating.jsx` — Rating display component.

## File Structure (important files)

- `src/App.js` — Router and route definitions.
- `src/index.js` — React entry point.
- `src/screens/HomeScreen.jsx` — Home screen UI.
- `src/screens/ProductView.jsx` — Product listing UI.
- `src/screens/ProductDetail.jsx` — Product detail UI.
- `src/products.js` — Static product data used by the app (seed/demo data).

## Client Reference / Current Presence

- **Facebook page (client)**: https://www.facebook.com/AnFBizz
- **Inventory G-sheet (client)**: (https://docs.google.com/spreadsheets/d/1nS-7WkI467lnhNCQnr9uQLMnPqQQ_dWYgWYg0WXjzOg/edit?gid=252652698#gid=252652698) — the store currently uses a Google Sheet for inventory.

## How this project addresses the issues

- Consolidates product information into an accessible web interface.
- Makes product images and details browsable, searchable and linkable.
- Prepares the frontend to be connected to a backend (API) or a CMS, replacing brittle Google Sheets.

## Next steps / Recommendations

- Add a lightweight backend or headless CMS to store full product data (images, specs, availability).
- Add pagination, search, and filtering for the product list.
- Add a product management admin UI for store staff to manage inventory online.
- Add contact and ordering flows (or integrate with a marketplace / checkout system).

## Backend (Django REST) - Added for Quiz 2

This repository now includes a minimal Django REST backend inside the `backend/` folder. The backend provides a `Product` model and three API endpoints required for the quiz:

- `GET /api/` : API routes listing (returns links to endpoints)
- `GET /api/products/` : List view - returns all products
- `GET /api/products/<id>/` : Detail view - returns a single product by id

Important notes and setup:

- The backend uses environment variables. See `backend/.env.example` for required variables. Do NOT commit your real `backend/.env` file.
- CORS is configured using `CORS_ALLOWED_ORIGINS` from environment variables. `CORS_ALLOW_ALL_ORIGINS` is not used.
- A minimal `db.sqlite3` file is included at `backend/db.sqlite3` per the quiz instructions.
- `backend/requirements.txt` lists required Python packages.

To run the backend locally (recommended inside a Python virtual environment):

```powershell
cd backend
python -m venv venv
; .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit `backend/.env` to set `SECRET_KEY` and `CORS_ALLOWED_ORIGINS` (include your frontend origin)
python manage.py migrate
python manage.py runserver
```

The frontend expects the API to be reachable (for local dev) at `http://localhost:8000/api/` and the frontend dev server runs on `http://localhost:3000` by default. Update `CORS_ALLOWED_ORIGINS` accordingly.

Notes about Quiz 2 updates:
- The README title and instructions reflect both Quiz 1 and Quiz 2 (repository label changed to `Quiz-1&2-Datastalgo-Tuazon`).
- Both frontend and backend use environment variables (`REACT_APP_API_URL` in the frontend and `backend/.env` for the backend).
- The backend includes `requirements.txt` and `backend/.env.example`. The repository `.gitignore` excludes local `node_modules` and Python virtual environments and ignores `backend/.env`.
- A seeded `backend/db.sqlite3` is included per the quiz instructions.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
