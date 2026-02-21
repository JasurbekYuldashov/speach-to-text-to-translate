# Voice Translation Backend

Real-time audio transcription va translation uchun backend server. Foydalanuvchidan audio stream qabul qilib, OpenAI Whisper orqali transcribe qiladi va GPT-4o-mini orqali tarjima qiladi.

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Real-time**: Socket.IO
- **AI**: OpenAI API (Whisper + GPT-4o-mini)

## Loyiha Strukturasi

```
src/
├── index.ts                  # Server entry point (Express + Socket.IO)
├── config/index.ts           # dotenv konfiguratsiyasi
├── constants/
│   ├── envs.ts               # Environment variables
│   └── langs.ts              # Til sozlamalari va promptlar
└── services/
    ├── socket.service.ts     # Socket.IO event handler'lar
    └── translate.service.ts  # OpenAI transcription & translation
```

## Boshlash

### 1. Dependency'larni o'rnatish

```bash
cd backend
npm install
```

### 2. Environment variables

Root papkada `.env` fayl yarating:

```env
PORT=3000
OPENAI_API_KEY=your_openai_api_key
```

| O'zgaruvchi      | Tavsif                      | Default |
| ---------------- | --------------------------- | ------- |
| `PORT`           | Server port                 | `3000`  |
| `OPENAI_API_KEY` | OpenAI API kaliti (majburiy) | —       |

### 3. Serverni ishga tushirish

**Development rejim:**

```bash
npm run dev
```

**Production rejim:**

```bash
npm run build
npm start
```

## Socket.IO Events

### Client -> Server

| Event          | Payload                              | Tavsif                            |
| -------------- | ------------------------------------ | --------------------------------- |
| `audio:start`  | `{ fromLang: string, toLang: string }` | Til juftligini yuborish           |
| `audio:chunk`  | `Blob / Buffer`                      | Audio chunk yuborish              |
| `audio:stop`   | —                                    | Yozishni to'xtatish              |

### Server -> Client

| Event           | Payload  | Tavsif                    |
| --------------- | -------- | ------------------------- |
| `transcription` | `string` | Transkripsiya natijasi    |
| `translation`   | `string` | Tarjima natijasi          |

## Qo'llab-quvvatlanadigan tillar

- **English** — Standart amerikan ingliz tili
- **Uzbek** — Lotin yozuvi (o', g', sh, ch)
