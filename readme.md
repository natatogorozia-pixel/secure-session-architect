# 🛡️ Secure Session Architect

**Secure Session Architect** არის სასწავლო პროექტი, რომელიც აგებულია სუფთა (Vanilla) JavaScript-ზე. პროექტის მიზანია ბრაუზერის Web Storage API-ების (`localStorage` და `sessionStorage`) მუშაობის პრინციპების შესწავლა და მარტივი ავთენტიფიკაციის სისტემის სიმულაცია Backend-ის გარეშე.

## 🚀 ძირითადი ფუნქციონალი

- **რეგისტრაცია:** მომხმარებლის მონაცემების შენახვა `localStorage`-ში ხანგრძლივი შენახვისთვის.
- **ავტორიზაცია (Login):** სესიის მართვა `sessionStorage`-ით (მონაცემები იშლება ტაბის დახურვისას).
- **Client-side ვალიდაცია:** ფორმების შემოწმება JavaScript-ით (მეილის ფორმატი, პაროლის სირთულე Regex-ით).
- **DASHBOARD:** დაცული გვერდი, რომელიც ხელმისაწვდომია მხოლოდ ავტორიზებული მომხმარებლებისთვის.
- **UI State Management:** ტაბებს შორის გადართვა და პაროლის ხილვადობის კონტროლი (Show/Hide).
- **Accessibility:** ARIA ატრიბუტების გამოყენება უკეთესი ხელმისაწვდომობისთვის.

## 🛠️ ტექნოლოგიები

- **HTML5:** სემანტიკური მარკაპი.
- **CSS3:** Custom Properties (ცვლადები), CSS Grid, Flexbox და **BEM** მეთოდოლოგია.
- **JavaScript (ES6+):** DOM მანიპულაცია, Event Handling, JSON სერიალიზაცია.

## 📂 პროექტის სტრუქტურა

```text
secure-session-architect/
│
├── index.html      # UI სტრუქტურა (Header, Auth, Dashboard)
├── style.css       # სტილები (BEM & Responsive)
├── app.js          # აპლიკაციის ლოგიკა და სესიების მართვა
└── README.md       # პროექტის დოკუმენტაცია