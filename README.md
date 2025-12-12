# Authentication system Django+VueJS
Currently in development – **not ready for production.**

This project includes basic authentication features such as Home, Sign Up, Login, and Profile views.
The frontend uses toast notifications for status messages, and client-side validation is implemented with Yup, displaying error messages below input fields.

![App Screenshot](./docs/img/interface1.png)


## Tech Stack

**Fronted:** VueJs, TailwindCSS

**Backend:** Python, Django

## Run Locally

**1. Clone the project**

```bash
  git clone https://github.com/localhost-5555/Authentication-system-Djando-VueJS.git
```

**🛠 Backend Setup (Django)**

Navigate to the backend directory:

Note: This project currently installs dependencies globally because a virtual environment is not configured.

```bash
  cd backend
```

Install dependencies, to run the server you need to install libraries from requirements.txt file, in this case the installation is globally since we didn't set a virtual environment.

```bash
  pip install -r requirements.txt
```
**Configure environment variables**

Rename:

```bash
  .env.example → .env
```
Then update the fields inside with your own values.

**Start the backend server**

```bash
  python3 manage.py runserver 0.0.0.0:8000
```

## 🎨 Frontend Setup (Vue.js)

**Run frontend server**

Navigate to the frontend:

```bash
  cd frontend
```

Install dependencies.

```bash
  npm install
```
**Configure environment variables**

Rename:

```bash
  .env.example → .env
```
Then update the fields inside with your own values.

**Start the frontend server**

```bash
  npm run dev
```
**Sign Up**

![App Screenshot](./docs/img/interface2.png)

**Client-side validation**

![App Screenshot](./docs/img/interface3.png)

**Profile**

![App Screenshot](./docs/img/interface4.png)

**Confirm Dialog**

![App Screenshot](./docs/img/interface5.png)
