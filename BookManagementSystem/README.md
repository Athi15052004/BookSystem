# College Library - Book Management System

A complete, production-quality **Book Management System** for a college library, built with
**Django (Python)**, **SQLite3**, **HTML5**, **CSS3**, **JavaScript**, and **Bootstrap 5**.

Suitable as an M.Sc. Computer Science mini project.

---

## Features

- **Admin Authentication** — login, logout, session management, password validation (Django's built-in auth system)
- **Dashboard** — total books, available books, issued books, returned books, total students, recent activity feed
- **Book Management** — add / view / update / delete, search, filter by category and author
- **Student Management** — add / view / edit / delete students
- **Borrow & Return Module** — issue book, return book, issue/return dates, availability checks, prevents issuing unavailable books
- **Search** — by title, author, ISBN, or category
- **Modern responsive UI** — sidebar navigation, top bar, dashboard cards, responsive tables, pagination, Bootstrap 5, Font Awesome icons
- **Custom 404 / 500 error pages**
- **CSRF protection, form validation, messages framework, delete confirmations**

---

## Project Structure

```
BookManagementSystem/
├── manage.py
├── requirements.txt
├── README.md
├── db.sqlite3                  (created after migration)
├── BookManagementSystem/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── views.py
│   ├── wsgi.py
│   └── asgi.py
├── library/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   ├── tests.py
│   └── migrations/
├── templates/
│   ├── base.html
│   ├── login.html
│   ├── dashboard.html
│   ├── books.html
│   ├── add_book.html
│   ├── edit_book.html
│   ├── students.html
│   ├── add_student.html
│   ├── edit_student.html
│   ├── issue_book.html
│   ├── return_book.html
│   ├── profile.html
│   ├── 404.html
│   ├── 500.html
│   └── includes/pagination.html
├── static/
│   ├── css/style.css
│   ├── js/script.js
│   └── images/
└── media/
```

---

## Setup Instructions

### 1. Create a virtual environment (recommended)

```bash
python -m venv venv
source venv/bin/activate      # On Windows: venv\Scripts\activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Apply database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Create an admin (superuser) account

```bash
python manage.py createsuperuser
```

Follow the prompts to set a username, email, and password.

### 5. Run the development server

```bash
python manage.py runserver
```

### 6. Open the application

Visit **http://127.0.0.1:8000/** in your browser and log in with the superuser
credentials you created in step 4.

The Django admin panel is available at **http://127.0.0.1:8000/admin/**.

---

## Running Tests

```bash
python manage.py test
```

This runs the unit tests in `library/tests.py`, which cover:
- Book and Student model behaviour
- The full issue/return workflow (availability increments/decrements correctly)
- Preventing issue of unavailable books
- Login-required protection and authentication success/failure

---

## Notes for Reviewers / Evaluators

- All views that touch data require login (`@login_required`), and unauthenticated
  users are redirected to the login page.
- The `Borrow` model tracks `issue_date`, `return_date`, and `status` (Issued/Returned).
  Issuing a book decrements `Book.available_quantity`; returning increments it back.
  The system also refuses to issue a book that has zero `available_quantity`.
- Search across books uses Django ORM `Q` objects to match title, author, ISBN, or category
  in one query; students can be searched by name, register number, email, or department.
- Pagination is implemented with Django's built-in `Paginator` (10 rows per page).
- The `SECRET_KEY` and `DEBUG=True` in `settings.py` are suitable for local development /
  academic demonstration only. For real deployment, move secrets to environment variables
  and set `DEBUG=False` with a proper `ALLOWED_HOSTS` list.

---

## License

This project was created for academic / educational purposes.

---

## Environment

- **Python** 3.8.1
- **Django** 4.2.30
