# Voice Translation Frontend

Real-time ovozli tarjima web ilovasi. Foydalanuvchi ovozini yozib oladi, backend serverga stream qiladi va real-time transkripsiya hamda tarjima natijalarini ko'rsatadi.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build tool**: Vite 7
- **State management**: Zustand
- **Forms**: React Hook Form
- **Real-time**: Socket.IO Client

## Loyiha Strukturasi

```
src/
├── components/              # Qayta ishlatiladigan UI komponentlar
│   ├── Button/              # Button komponenti
│   └── Select/              # React Hook Form bilan select
├── hooks/                   # Custom React hook'lar
│   ├── useSocket.ts         # Socket.IO ulanishi
│   └── useAudio.ts          # Audio yozish va silence detection
├── routes/                  # Sahifa komponentlari
│   └── main/                # Asosiy sahifa
│       ├── components/
│       │   ├── LangSelects/ # Til tanlash UI
│       │   ├── VoiceButton/ # Yozish/to'xtatish tugmasi
│       │   └── Messages/    # Xabarlar ro'yxati
│       └── index.tsx
├── store/                   # Zustand store'lar
│   ├── useSocketStatus.ts   # Ulanish holati
│   └── useTranslatedMessages.ts  # Xabarlar tarixi
├── types/                   # TypeScript tiplar
│   └── langs.ts             # Til konstantalari (EN, UZ)
├── App.tsx                  # Root komponent
├── main.tsx                 # Entry point
├── App.css                  # Asosiy stillar
└── index.css                # Global stillar
```

## Boshlash

### 1. Dependency'larni o'rnatish

```bash
cd frontend
npm install
```

### 2. Environment variables

Root papkada `.env` fayl yarating:

```env
VITE_API_BASE_URL=http://localhost:3000
```

| O'zgaruvchi          | Tavsif                   | Default                  |
| -------------------- | ------------------------ | ------------------------ |
| `VITE_API_BASE_URL`  | Backend server URL       | `http://localhost:3000`  |

### 3. Ilovani ishga tushirish

**Development rejim:**

```bash
npm run dev
```

Ilova `http://localhost:5173` da ochiladi.

**Production build:**

```bash
npm run build
npm run preview
```

## Mavjud Scriptlar

| Script          | Buyruq                     | Tavsif                          |
| --------------- | -------------------------- | ------------------------------- |
| `dev`           | `vite`                     | Development server              |
| `build`         | `tsc -b && vite build`     | TypeScript tekshiruv + build    |
| `lint`          | `eslint .`                 | ESLint tekshiruv                |
| `preview`       | `vite preview`             | Production build'ni ko'rish     |

## Ishlash Tartibi

1. Foydalanuvchi **manba tilini** va **maqsad tilini** tanlaydi
2. **Mikrofon tugmasini** bosib ovozni yozishni boshlaydi
3. Audio chunk'lar Socket.IO orqali backend'ga stream qilinadi
4. Foydalanuvchi gapirish to'xtatganda **silence detection** avtomatik to'xtatadi
5. Backend'dan **transkripsiya** va **tarjima** real-time qaytariladi
6. Natijalar chat ko'rinishida ekranda ko'rsatiladi
