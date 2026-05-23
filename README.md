# Job Registration Form

A multi-step job registration form built with **React** and **React Hook Form**.  
This project includes:

- Multi-step form navigation
- Form validation
- Dynamic skills section
- Local storage persistence
- Dark/Light mode toggle
- Review before submission
- Success screen after submit

---

## 🚀 Features

### ✅ Multi-Step Form
The form is divided into multiple steps:

1. Personal Information
2. Education Details
3. Skills
4. Review & Submit

---

### ✅ Form Validation
Validation is handled using **React Hook Form**.

Examples:
- Required fields
- Email validation
- Password validation

---

### ✅ Local Storage Support
Form data is automatically saved in `localStorage` so users do not lose progress after refreshing the page.

---

### ✅ Dynamic Skills Section
Users can dynamically add/remove skills.

---

### ✅ Dark Mode
Toggle between light and dark themes.

---

### ✅ Review Page
Users can review all entered data before final submission.

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── Step1.jsx
│   ├── Step2.jsx
│   ├── Step3.jsx
│   ├── Review.jsx
│   └── Success.jsx
│
├── App.js
├── App.css
└── main.jsx