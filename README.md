<![CDATA[<div align="center">

# 🛡️ ExamGuard

### Secure Online Examination Platform with Real-Time Proctoring

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

**ExamGuard** คือแพลตฟอร์มจัดสอบออนไลน์ที่มาพร้อมระบบคุมสอบอัจฉริยะ ตรวจจับพฤติกรรมที่น่าสงสัยแบบ Real-Time พร้อมระบบบันทึกคำตอบอัตโนมัติ ออกแบบมาเพื่อความโปร่งใสและปลอดภัยในทุกขั้นตอน

[Getting Started](#-getting-started) · [Features](#-features) · [Architecture](#-architecture) · [API Reference](#-api-reference) · [Database Schema](#-database-schema)

---

</div>

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Reference](#-api-reference)
- [User Roles & Workflows](#-user-roles--workflows)
- [Proctoring System](#-proctoring-system)
- [Environment Variables](#-environment-variables)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎓 สำหรับอาจารย์ (Teacher)

| Feature | Description |
|---------|-------------|
| **📝 สร้างข้อสอบ** | รองรับข้อสอบแบบ Multiple Choice และ Short Answer พร้อมกำหนดคะแนนแต่ละข้อ |
| **🏠 จัดการห้องสอบ** | สร้างห้องสอบด้วยรหัส 6 หลัก เปิด-ปิดห้องสอบได้ตามต้องการ |
| **👁️ ติดตามพฤติกรรม** | ดูรายงานพฤติกรรมนักเรียนแบบ Real-Time (สลับแท็บ, ออก Fullscreen, คัดลอก/วาง) |
| **📊 รายงานผลทันที** | สรุปคะแนนและพฤติกรรมการสอบแบบอัตโนมัติ |
| **⏱️ กำหนดเวลาสอบ** | ตั้งระยะเวลาทำข้อสอบเป็นนาที ระบบจะส่งอัตโนมัติเมื่อหมดเวลา |

### 🧑‍🎓 สำหรับนักเรียน (Student)

| Feature | Description |
|---------|-------------|
| **🔑 เข้าห้องสอบ** | กรอกรหัส 6 หลักเพื่อเข้าร่วมการสอบได้ทันที |
| **💾 บันทึกอัตโนมัติ** | ระบบ Auto-Save คำตอบทุกครั้งที่มีการเปลี่ยนแปลง ไม่ต้องกลัวเน็ตหลุด |
| **⏳ นับเวลาถอยหลัง** | แสดงเวลาคงเหลือแบบ Real-Time พร้อมแจ้งเตือนเมื่อใกล้หมดเวลา |
| **📱 Responsive UI** | ใช้งานได้ทุกอุปกรณ์ ทั้ง Desktop, Tablet และ Mobile |
| **📋 ประวัติการสอบ** | ดูประวัติการสอบย้อนหลังได้ |

### 🔒 ระบบคุมสอบ (Proctoring)

- **Tab Switching Detection** — ตรวจจับเมื่อนักเรียนสลับแท็บหรือหน้าต่าง
- **Fullscreen Enforcement** — บังคับโหมดเต็มหน้าจอ และบันทึกเมื่อออกจาก Fullscreen
- **Copy/Paste Prevention** — ตรวจจับและบันทึกความพยายามในการคัดลอก/วาง
- **Right-Click Blocking** — ป้องกันการคลิกขวา
- **Event Throttling** — ป้องกันการบันทึก Event ซ้ำซ้อน (2 วินาที cooldown)
- **Auto-Submit on Timeout** — ส่งข้อสอบอัตโนมัติเมื่อหมดเวลา

---

## 🛠️ Tech Stack

```
┌─────────────────────────────────────────────────────────┐
│  Frontend                                               │
│  ├── Next.js 16 (App Router + Server Components)        │
│  ├── React 19                                           │
│  ├── TypeScript 5                                       │
│  ├── Tailwind CSS 4                                     │
│  └── shadcn/ui (Button, Card, Input, RadioGroup, etc.)  │
├─────────────────────────────────────────────────────────┤
│  Backend                                                │
│  ├── Next.js Server Actions                             │
│  ├── Next.js Route Handlers (API)                       │
│  ├── NextAuth.js v5 (Credentials Provider + JWT)        │
│  └── bcrypt.js (Password Hashing)                       │
├─────────────────────────────────────────────────────────┤
│  Database                                               │
│  ├── PostgreSQL                                         │
│  ├── Prisma ORM v7 (with @prisma/adapter-pg)            │
│  └── Prisma Client                                      │
├─────────────────────────────────────────────────────────┤
│  UI / UX                                                │
│  ├── Lucide React (Icons)                               │
│  ├── Sonner (Toast Notifications)                       │
│  ├── class-variance-authority (Variant Styling)         │
│  ├── clsx + tailwind-merge (Class Utilities)            │
│  └── tw-animate-css (Animations)                        │
└─────────────────────────────────────────────────────────┘
```

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Client["🖥️ Client (Browser)"]
        LP[Landing Page]
        AUTH[Login / Register]
        TD[Teacher Dashboard]
        SD[Student Dashboard]
        ET[Exam Taking UI]
        PR[useProctor Hook]
    end

    subgraph Server["⚙️ Next.js Server"]
        SA[Server Actions]
        RH[Route Handlers]
        AM[Auth Middleware]
    end

    subgraph Database["🗄️ PostgreSQL"]
        US[(Users)]
        EX[(Exams)]
        QS[(Questions)]
        RM[(Rooms)]
        AT[(Attempts)]
        AN[(Answers)]
        PE[(ProctorEvents)]
    end

    AUTH -->|credentials| AM
    AM -->|JWT session| SA
    TD -->|create exam/room| SA
    SD -->|join room| SA
    ET -->|auto-save| RH
    PR -->|log events| RH
    SA --> Database
    RH --> Database
```

### Request Flow

```
User Action → React Component → Server Action / API Route → Prisma ORM → PostgreSQL
                                        ↓
                              NextAuth Session Check
                              Role-Based Access Control
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **PostgreSQL** ≥ 14.x (running instance)
- **npm** or **pnpm** or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/MarkeloPuangpoo/examguard.git
cd examguard

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your database URL and auth secret (see Environment Variables section)

# 4. Generate Prisma Client & push schema to database
npx prisma generate
npx prisma db push

# 5. (Optional) Seed the database
npx prisma db seed

# 6. Start development server
npm run dev
```

The application will be available at **`http://localhost:3000`**

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality checks |
| `npx prisma studio` | Open Prisma Studio for database management |
| `npx prisma db push` | Push schema changes to database |
| `npx prisma generate` | Regenerate Prisma Client |

---

## 📁 Project Structure

```
examguard/
├── prisma/
│   └── schema.prisma              # Database schema definition
├── public/                         # Static assets
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/              # Login page
│   │   │   └── register/           # Registration page
│   │   ├── actions/
│   │   │   ├── auth.ts             # Authentication actions (login, register)
│   │   │   ├── exam.ts             # Exam CRUD actions
│   │   │   ├── question.ts         # Question management actions
│   │   │   ├── room.ts             # Room creation & management
│   │   │   ├── attempt.ts          # Start exam attempt
│   │   │   └── submit-exam.ts      # Submit & auto-grade exam
│   │   ├── api/
│   │   │   ├── auth/               # NextAuth API routes
│   │   │   ├── autosave/
│   │   │   │   └── route.ts        # Auto-save answers endpoint
│   │   │   └── proctor/
│   │   │       └── route.ts        # Proctor event logging endpoint
│   │   ├── dashboard/
│   │   │   ├── layout.tsx          # Dashboard shell (nav, user info, logout)
│   │   │   ├── teacher/
│   │   │   │   ├── page.tsx        # Teacher dashboard (exam list)
│   │   │   │   ├── exam/
│   │   │   │   │   ├── new/        # Create new exam form
│   │   │   │   │   └── [examId]/   # Exam detail & question management
│   │   │   │   └── room/
│   │   │   │       └── [roomId]/   # Room management & live monitoring
│   │   │   └── student/
│   │   │       └── page.tsx        # Student dashboard (join room, history)
│   │   ├── exam/
│   │   │   └── [roomId]/
│   │   │       ├── page.tsx        # Exam lobby (pre-exam info)
│   │   │       └── take/
│   │   │           ├── page.tsx    # Exam page (server component)
│   │   │           └── exam-client.tsx  # Exam UI (client component)
│   │   ├── globals.css             # Global styles & design tokens
│   │   ├── layout.tsx              # Root layout
│   │   └── page.tsx                # Landing page
│   ├── components/
│   │   └── ui/                     # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── radio-group.tsx
│   │       ├── sonner.tsx
│   │       └── textarea.tsx
│   ├── hooks/
│   │   └── useProctor.ts           # Proctoring hook (behavior monitoring)
│   └── lib/
│       ├── auth.ts                 # NextAuth configuration
│       ├── auth-helpers.ts         # Session & role verification utilities
│       ├── prisma.ts               # Prisma client singleton
│       └── utils.ts                # General utilities (cn, etc.)
├── .env                            # Environment variables
├── components.json                 # shadcn/ui configuration
├── next.config.ts                  # Next.js configuration
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## 🗄️ Database Schema

```mermaid
erDiagram
    User ||--o{ Exam : creates
    User ||--o{ ExamAttempt : takes
    Exam ||--o{ Question : contains
    Exam ||--o{ ExamRoom : has
    ExamRoom ||--o{ ExamAttempt : hosts
    ExamAttempt ||--o{ Answer : records
    ExamAttempt ||--o{ ProctorEvent : monitors
    Question ||--o{ Answer : receives

    User {
        string id PK
        string name
        string email UK
        string passwordHash
        enum role "TEACHER | STUDENT"
        datetime createdAt
    }

    Exam {
        string id PK
        string title
        string description
        string teacherId FK
        int duration "minutes"
        datetime createdAt
    }

    Question {
        string id PK
        string examId FK
        enum type "CHOICE | SHORT_ANSWER"
        string text
        json options "array of choices"
        string correctAnswer
        int order
        int points
    }

    ExamRoom {
        string id PK
        string examId FK
        string code UK "6-char join code"
        boolean isOpen
        datetime startTime
        datetime endTime
        datetime createdAt
    }

    ExamAttempt {
        string id PK
        string studentId FK
        string roomId FK
        enum status "IN_PROGRESS | SUBMITTED | TIME_EXPIRED"
        int score
        datetime startedAt
        datetime submittedAt
    }

    Answer {
        string id PK
        string attemptId FK
        string questionId FK
        string answer
        boolean isCorrect "nullable"
        datetime updatedAt
    }

    ProctorEvent {
        string id PK
        string attemptId FK
        enum type "TAB_HIDDEN | TAB_VISIBLE | FULLSCREEN_EXIT | COPY_ATTEMPT | PASTE_ATTEMPT | RIGHT_CLICK | TIME_EXPIRED"
        datetime timestamp
        json metadata
    }
```

### Models Overview

| Model | Purpose | Key Relations |
|-------|---------|---------------|
| **User** | ผู้ใช้งาน (อาจารย์/นักเรียน) | สร้างข้อสอบ (Teacher), ทำข้อสอบ (Student) |
| **Exam** | ข้อสอบ | มีหลายคำถาม, หลายห้องสอบ |
| **Question** | คำถามในข้อสอบ | รองรับ Choice / Short Answer |
| **ExamRoom** | ห้องสอบ (มีรหัส 6 หลัก) | เปิด-ปิดได้, มีหลาย Attempts |
| **ExamAttempt** | การทำข้อสอบของนักเรียน | มีคำตอบ, มี Proctor Events |
| **Answer** | คำตอบของนักเรียน | auto-graded สำหรับ Choice |
| **ProctorEvent** | บันทึกพฤติกรรมระหว่างสอบ | Tab switch, Fullscreen exit, etc. |

---

## 📡 API Reference

### Route Handlers

#### `POST /api/autosave`
Auto-save student answers during exam.

```json
// Request Body
{
  "attemptId": "clxxx...",
  "questionId": "clyyy...",
  "answer": "selected answer text"
}

// Response (200)
{ "success": true }
```

#### `POST /api/proctor`
Log proctoring events.

```json
// Request Body
{
  "attemptId": "clxxx...",
  "type": "TAB_HIDDEN",
  "metadata": { "time": 1714500000000 }
}

// Response (200)
{ "success": true }
```

### Server Actions

| Action | File | Description |
|--------|------|-------------|
| `login` | `actions/auth.ts` | Authenticate user with email & password |
| `register` | `actions/auth.ts` | Create new user account |
| `createExam` | `actions/exam.ts` | Create a new exam (Teacher only) |
| `addQuestion` | `actions/question.ts` | Add question to an exam |
| `deleteQuestion` | `actions/question.ts` | Remove question from an exam |
| `createRoom` | `actions/room.ts` | Create exam room with 6-char code |
| `startExam` | `actions/attempt.ts` | Start an exam attempt (Student only) |
| `submitExam` | `actions/submit-exam.ts` | Submit exam & auto-grade choices |

---

## 👥 User Roles & Workflows

### 🧑‍🏫 Teacher Workflow

```
Register (role: TEACHER)
    └── Login
        └── Dashboard
            ├── Create Exam (title, description, duration)
            │   └── Add Questions (Choice / Short Answer)
            ├── Create Room (generates 6-char code)
            │   ├── Open Room → Share code with students
            │   └── Monitor students in real-time
            └── View Results
                ├── Scores per student
                └── Proctor event log
```

### 🧑‍🎓 Student Workflow

```
Register (role: STUDENT)
    └── Login
        └── Dashboard
            ├── Enter 6-digit room code
            │   └── Exam Lobby (view exam info)
            │       └── Start Exam
            │           ├── Fullscreen mode activated
            │           ├── Answer questions (auto-saved)
            │           ├── Navigate between questions
            │           └── Submit exam (manual or auto on timeout)
            └── View Exam History
```

---

## 🔐 Proctoring System

The proctoring system is implemented via the `useProctor` custom hook, which attaches browser event listeners during the exam.

### Monitored Events

| Event | Trigger | Browser API |
|-------|---------|-------------|
| `TAB_HIDDEN` | Student switches to another tab/window | `visibilitychange` |
| `TAB_VISIBLE` | Student returns to exam tab | `visibilitychange` |
| `FULLSCREEN_EXIT` | Student exits fullscreen mode | `fullscreenchange` |
| `COPY_ATTEMPT` | Student tries to copy text | `copy` |
| `PASTE_ATTEMPT` | Student tries to paste text | `paste` |
| `RIGHT_CLICK` | Student right-clicks on the page | `contextmenu` |
| `TIME_EXPIRED` | Exam timer reaches zero | Client timer |

### How It Works

1. **Hook Activation** — `useProctor(attemptId)` is called when exam UI mounts
2. **Event Listeners** — Registers listeners for visibility, fullscreen, copy/paste, and context menu
3. **Throttling** — Events are throttled with a 2-second cooldown to prevent spam
4. **Logging** — Events are sent to `POST /api/proctor` with `keepalive: true` for reliability
5. **Fullscreen** — Automatically requests fullscreen mode 1 second after mount

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/examguard"

# NextAuth.js
AUTH_SECRET="your-random-secret-key-here"
```

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `AUTH_SECRET` | ✅ | Secret key for NextAuth JWT signing |

> **Tip:** Generate a secure `AUTH_SECRET` with `openssl rand -base64 32`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/amazing-feature`
3. **Commit** your changes: `git commit -m 'feat: add amazing feature'`
4. **Push** to the branch: `git push origin feat/amazing-feature`
5. **Open** a Pull Request

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Usage |
|--------|-------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation changes |
| `style:` | Code style (formatting, no logic change) |
| `refactor:` | Code refactoring |
| `test:` | Adding or updating tests |
| `chore:` | Maintenance tasks |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

**ExamGuard — จัดสอบออนไลน์อย่างมั่นใจ โปร่งใส และปลอดภัย**

</div>
]]>
