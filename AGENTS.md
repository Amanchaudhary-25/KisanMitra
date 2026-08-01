# Custom Agent Instructions & Project Guidelines

This file provides context and instructions for AI coding assistants working on this project. The system automatically injects these rules into the agent's instructions for all subsequent turns.

---

## 🏗️ Project Architecture & Tech Stack

- **Frontend**: React 18+ with Vite, TypeScript, and Tailwind CSS.
- **Styling**: Modern, minimalist aesthetic using Tailwind utility classes. Avoid custom CSS files or inline styling.
- **Icons**: Always import icons from `lucide-react`.
- **Animations**: Use `motion` from `motion/react` for elegant visual transitions.
- **Audio/Voice Input**: Uses the native browser **Web Speech API** (`SpeechRecognition` / `webkitSpeechRecognition`) for high-fidelity, real-time multilingual voice transcription (supports English, Hindi, and other regional Indian languages). Do not fall back to mock text inputs unless the browser does not support the Speech API.

---

## ☕ Transitioning to a Java-Based Backend (Spring Boot)

If the user requests to make the application Java-based, follow this architectural strategy:

1. **Decoupled Full-Stack Architecture**:
   - **Frontend**: Keep the fully optimized React + TypeScript + Tailwind frontend in place. It represents high-quality UX and responsive design that should not be replaced by standard Java server-side rendering (like Thymeleaf or JSP).
   - **Backend**: Implement a separate **Spring Boot (Java)** application to serve as the REST API backend.
2. **API Communication**:
   - Configure the Vite dev server proxy or change API endpoints in the frontend to point to the Spring Boot server (typically running on `http://localhost:8080` in local environments).
   - Use standard REST controllers in Spring Boot with JSON responses (`@RestController`).
3. **Database Integration**:
   - Use Spring Data JPA with PostgreSQL, MySQL, or Cloud SQL for data persistence on the Java backend.

---

## 🎨 Design & Usability Principles

- **Minimalism**: Maintain generous negative space, clean typography (Inter / Space Grotesk), and standard border radii (8–12px).
- **No System Clutter**: Do not display telemetry, server logs, active container port numbers, or "online" indicators in margins unless explicitly requested. Keep the interface focused purely on the end-user's task.
- **Multilingual Support**: Support regional languages seamlessly, utilizing the translations dictionary pattern found in `src/translations.ts`.
