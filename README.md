# Academic ERP – 5.1 Student Domain CRUD

Allows an **employee of the Administration department** to sign in with Google and
add / modify / delete academic domains (e.g. *MTech CSE*, *IMTech ECE*, per batch) with
**program, batch, capacity and qualification required**, and to **view the students belonging to a domain**.

| Layer     | Technology                                              |
|-----------|---------------------------------------------------------|
| Front-end | React 18, Vite, React Router, `@react-oauth/google`     |
| Back-end  | Spring Boot 3.2 (Java 17), Spring Security, Spring Data JPA / Hibernate |
| Database  | MySQL 8.0.16+                                           |
| Auth      | Google OAuth (ID token) -> backend verifies -> app JWT; RBAC: `ADMIN`, `NORMAL_USER` |

## 1. Google OAuth client
1. Google Cloud Console -> *APIs & Services* -> *Credentials* -> **Create OAuth client ID** -> *Web application*.
2. *Authorised JavaScript origins*: `http://localhost:5173`.
3. Copy the client ID (`xxxx.apps.googleusercontent.com`). While the consent screen is in *Testing*,
   add the Admin and Normal-User Gmail accounts as **test users**.

## 2. Database
Table and column names follow the Academic-ERP class diagram (Domains: program, batch, capacity, qualification).
Edit the two placeholder e-mails in `database/insert_academic_erp.sql` (use **two different** real Gmail accounts), then:
```bash
mysql -u root -p < database/create_academic_erp.sql
mysql -u root -p < database/alter_academic_erp.sql
mysql -u root -p < database/insert_academic_erp.sql
```

## 3. Backend (port 8080)
```bash
cd backend
export DB_USERNAME=root DB_PASSWORD=your_mysql_password
export GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
export JWT_SECRET=some-long-random-string-of-at-least-32-characters
mvn spring-boot:run
```

## 4. Front-end (port 5173)
```bash
cd frontend
cp .env.example .env        # put the SAME client ID in VITE_GOOGLE_CLIENT_ID
npm install
npm run dev
```
Open http://localhost:5173 and sign in with the Admin or the Normal-User Google account.

## REST API
| Method | URL                         | Role            | Success | Errors                  |
|--------|-----------------------------|-----------------|---------|-------------------------|
| POST   | `/api/auth/google`          | public          | 200     | 400, 401, 403           |
| GET    | `/api/auth/me`              | any signed-in   | 200     | 401                     |
| GET    | `/api/domains?search=`      | Admin, User     | 200     | 401, 403                |
| GET    | `/api/domains/{id}`         | Admin, User     | 200     | 400, 404                |
| POST   | `/api/domains`              | Admin           | 201     | 400, 403, 409           |
| PUT    | `/api/domains/{id}`         | Admin           | 200     | 400, 403, 404, 409, 422 |
| DELETE | `/api/domains/{id}`         | Admin           | 204     | 403, 404, 409           |
| GET    | `/api/domains/{id}/students`| Admin           | 200     | 403, 404                |

## Where to change things
| Change | Files |
|--------|-------|
| Add a field to Domain (e.g. *duration*) | `database/create_*.sql` (new column) -> `entity/Domain.java` -> `dto/DomainRequest.java`, `dto/DomainResponse.java` -> `DomainService.apply()` -> `DomainForm.jsx` + `DomainsPage.jsx` |
| Change a validation rule | `dto/DomainRequest.java` (server) and `validate()` in `DomainForm.jsx` (client); DB rule in `alter_*.sql` |
| Change who can do what | `@PreAuthorize` in `controller/DomainController.java`; UI hiding via `isAdmin` in `DomainsPage.jsx` / `ProtectedRoute.jsx` |
| Add a new role | `entity/Role.java`, `chk_employees_role` in `alter_*.sql`, `@PreAuthorize` rules |
| Change an error message / status | `exception/GlobalExceptionHandler.java` (+ the exception thrown in `DomainService`) |
| Change token lifetime / CORS / secrets | `application.properties` |
