# 🎓 UniCircle Kickstart Dashboard

The **UniCircle Kickstart Dashboard** is a centralized platform built for university students to manage non-academic needs such as buying & selling items, finding shared housing, and connecting with tutors or learners.  
It provides a **secure, student-only environment** where verified users can collaborate, communicate, and support each other, reducing everyday hassle while fostering a strong student community.

---

## 🚀 About
UniCircle is designed to replace scattered and unsafe sources like social media groups and generic marketplaces with a **trusted, student-focused dashboard**.  
Students can quickly manage their marketplace posts, accommodation listings, and tutoring services, all while staying connected through in-app messaging and a rating system that ensures transparency and safety.

---

## 🗂️ Project Structure

```
Unicircle/
├── index.html                  # Hero / landing page (documentation-driven)
├── assets/
│   ├── css/
│   │   ├── style.css           # Landing page design system
│   │   └── dashboard.css       # Dashboard styles
│   ├── js/
│   │   └── script.js           # Nav, reveal, PDF/image viewers, wishlist form
│   └── images/
│       ├── illustration.JPG
│       ├── acc.png
│       └── docs/               # Screens & diagrams extracted from the PDFs
├── pages/
│   └── dashboard.html          # Student dashboard demo
├── Documentation/              # Source PDFs (SRS, management, initial report)
└── docs/
    └── notes/                  # Task notes (T1–T5, instructions)
```

The landing page reads directly from the `Documentation/` PDFs: the objectives, features, planning, budget, team and UI screens are all sourced from those documents, and every PDF can be viewed in-browser from the page.

> **Wishlist instead of login:** there is no login/registration flow. Visitors fill in the interested/wishlist form and the submitted fields open a pre-filled email addressed to `promiseitsnotfake@gmail.com`.

---

## ⭐ Features

### 🔐 User Profile & Verification
- Secure registration with **university email verification (OTP)**
- Profile snapshot with editable details

### 🛒 Marketplace Management
- Post, browse, and search used items  
- Track **active, sold, and pending listings**  
- Secure price negotiation through in-app chat  

### 🏠 Housing Hub
- Post accommodation ads with rent, location, and roommate preferences  
- Browse listings with smart filters (rent, amenities, roommates)  
- Safe connections with verified students  

### 📚 Tutoring & Learning
- Tutors create detailed profiles (subjects, availability, rates)  
- Learners post **“Tutor Needed”** requests  
- Search & filter tutors by subject, rating, or schedule  
- Track tutoring sessions and reviews  

### 💬 Communication Center
- Built-in chat for buyers, sellers, roommates, and tutors  
- Real-time notifications for messages and requests  
- Privacy-first (no sharing of personal contacts)  

### ⭐ Trust & Transparency
- Ratings and reviews after each transaction or session  
- Build credibility through a transparent feedback system  

### 📊 Dashboard Insights
- Activity overview (items sold, housing filled, tutoring hours)  
- Ratings & reviews summary  
- Quick actions panel (Post Item, Add Listing, Request Tutor, Report Issue)  

### 🛡️ Administration & Safety
- Admin tools for **user verification, moderation, and dispute handling**  
- System analytics (user activity, engagement metrics)  
- Encrypted chats and student-only access  

---

## 🏗️ Tech Stack (Suggested)
- **Frontend:** React / Next.js  
- **Backend:** Node.js / Express  
- **Database:** MongoDB / PostgreSQL  
- **Authentication:** University email + OTP verification  
- **Hosting:** Vercel / Netlify / AWS  

---

## 📌 Roadmap
- [ ] Implement user registration & verification  
- [ ] Build marketplace module  
- [ ] Add housing listing system  
- [ ] Develop tutor/learner matching  
- [ ] Integrate in-app messaging  
- [ ] Add rating & review system  
- [ ] Admin panel & analytics  

---

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you’d like to improve.  

---

## 📄 License
This project is licensed under the **MIT License** – feel free to use, modify, and share.

---
