# FastSecure - Scalable FastAPI & Vanilla JS Project

A secure, scalable REST API built with FastAPI and PostgreSQL, featuring Role-Based Access Control (RBAC) and a lightweight Vanilla JS/CSS frontend.

## Features
- **Authentication:** JWT-based login and registration with password hashing (Bcrypt).
- **RBAC:** Differentiated permissions for `user` and `admin` roles.
- **Entities:** 
    - **Tasks:** Users can manage their own tasks; admins can manage all tasks.
    - **Products:** Admins can create/update/delete; users can only view.
- **Documentation:** Auto-generated Swagger UI at `/docs`.
- **Validation:** Strict input sanitization using Pydantic.

## Prerequisites
- Python 3.9+
- PostgreSQL

## Setup & Installation

### Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables in `.env`:
   ```env
   SECRET_KEY=your_secret_key
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=password
   POSTGRES_SERVER=localhost
   POSTGRES_PORT=5432
   POSTGRES_DB=assignment_db
   ```
5. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Docker (Recommended for Deployment)
If you have Docker installed, you can run the entire project (Backend + Frontend) with one command:
```bash
docker-compose up --build
```
- **Backend:** `http://localhost:8000`
- **Frontend:** `http://localhost:80` (or just `http://localhost`)

## Scalability Note
To ensure this system can handle high traffic and complex requirements, we can implement the following:
1. **Caching (Redis):** Implement caching for frequently accessed data like the Product list to reduce database load.
2. **Microservices:** Decouple the Auth service from the Task/Product services to allow independent scaling.
3. **Load Balancing:** Use Nginx or HAProxy to distribute traffic across multiple FastAPI instances.
4. **Database Optimization:** Use Read Replicas for PostgreSQL to handle high read volumes.
5. **Background Tasks:** Use Celery with Redis/RabbitMQ for long-running tasks like sending emails or processing data.
6. **Containerization:** Use Docker and Kubernetes for consistent deployment and easy scaling.

## API Documentation
Once the backend is running, visit:
- **Swagger UI:** `http://localhost:8000/docs`
- **ReDoc:** `http://localhost:8000/redoc`
