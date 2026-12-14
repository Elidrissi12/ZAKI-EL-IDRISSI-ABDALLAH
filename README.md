# 🚀 Portfolio – ZAKI EL IDRISSI ABDALLAH

Portfolio personnel moderne et responsive présentant mes projets, compétences et expériences, avec support multilingue (FR/EN), animations légères et déploiement simplifié.

## ✨ Fonctionnalités
- Hero animé (typing) avec CTA vers projets et contact
- Sections projets, domaines PFE, stages, à-propos, certifications, contact
- Navigation fluide (react-scroll) et animations au scroll
- Lazy loading des pages (React.lazy + Suspense) et ErrorBoundary
- Multilingue via un provider i18n custom
- Déploiement prêt pour GitHub Pages ou Vercel

## 🛠 Stack
- React 17 (Create React App)
- styled-components + MUI
- react-scroll, react-animate-on-scroll, react-type-animation
- i18n maison (`src/i18n.js`)

## 📂 Structure rapide
```
src/
├─ pages/Home.js          # page principale qui compose les sections
├─ data/ProjectData.js    # projets + stack
├─ components/            # Hero, Projects, About, Contact, etc.
├─ i18n.js                # textes FR/EN
├─ App.js / App.css       # entrée app + styles globaux
public/
├─ images/…               # visuels (projets, portrait, logos)
├─ index.html             # meta de base
```

## 🚀 Projets mis en avant
- PlantGuard — Plant Disease Detection (React, FastAPI, TensorFlow) – [GitHub](https://github.com/Elidrissi12/plant-pfa) – [Démo](https://plant-app-elidrissi.vercel.app/)
- Homework Management (React, Node, Express, MongoDB) – [GitHub](https://github.com/Elidrissi12/devoir-backend)
- UML Class Diagram Editor (React) – [Démo](https://front-uml-zaki.vercel.app/)
- Clinident (Java/JavaFX/MySQL)
- IMAR HOTEL (C#/.NET/ASP.NET Core/SQL Server)

## ⚙️ Installation
```bash
git clone https://github.com/Elidrissi12/portfolio-react.git
cd portfolio-react
npm install
npm start
```
Ouvre ensuite http://localhost:3000.

## 🧭 Personnalisation rapide
- Hero et textes : `src/components/Hero/Hero.js` + clés `hero.*` dans `src/i18n.js`
- Projets et compétences : `src/data/ProjectData.js`
- Sections activées (stages, certifications, domaines PFE) : `src/pages/Home.js`
- Visuels : placer les images dans `public/images/` puis référencer leurs chemins

## 🌐 Déploiement
- Vercel : push et `vercel --prod` (recommande)
- GitHub Pages : `npm run deploy` (mettre `homepage` dans `package.json` à jour)

## 📞 Contact
- Email : zakielidrissiabdallah@gmail.com
- LinkedIn : https://www.linkedin.com/in/abdallah-zaki-el-idrissi-23484121b/
- GitHub : https://github.com/Elidrissi12
- Portfolio en ligne : https://zaki-el-idrissi-abdallah.vercel.app/

## 📄 Licence
MIT

