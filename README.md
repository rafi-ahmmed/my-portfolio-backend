## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root and update the database connection URL.

```env
DATABASE_URL="your_database_connection_url"
```

### 4. Run Prisma Migration

Before starting the application, run the following commands:

```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Start the Development Server

```bash
npm run dev
```

The application should now be running locally.