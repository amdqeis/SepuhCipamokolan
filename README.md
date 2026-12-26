# Sepuh Cipamokolan

Full-stack platform for elderly data management and welfare monitoring at the RW level.

Live deployment: https://sepuh-cipamokolan.vercel.app

## Features

- Authentication and password recovery (`forgot-password`)
- Elderly profile and ADL form input (`adlForm.py`)
- Data table view for registered elderly residents
- Excel template support (`backend/static/file/LansiaTemplate.xlsm`)
- Monitoring dashboard

## Tech Stack

- **Frontend**: Next.js, TypeScript, Tailwind CSS, Radix UI
- **Backend**: Python, Flask, Flask-SQLAlchemy, Flask-Migrate, Flask-Mail, Flask-Bcrypt, Pandas, GeoPandas, Gunicorn
- **Database**: PostgreSQL

## Environment Variables

Configure the backend environment variables before running:

- `DATABASE_URL`
- `SECRET_KEY`
- `MAIL_USERNAME`
- `MAIL_PASSWORD`
- `MAIL_DEFAULT_SENDER`
- `FRONTEND_URL`

## Setup and Run

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

For production WSGI serving:

```bash
gunicorn wsgi:app
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
