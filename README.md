# SpotiStats SaaS Platform

A professional music data analytics dashboard built with Next.js 15, Tailwind CSS, and Recharts. This platform tracks Spotify song statistics (likes, comments, favorites) over time, providing hourly updates and daily growth attribution.

## 🚀 Features

- **Real-time Dashboard**: Visualize song performance with interactive charts.
- **Hourly Data Tracking**: Granular data collection for high-priority songs (Rank A).
- **Daily Growth Analytics**: Attribute growth to specific days.
- **Role-Based Access**: Admin and User roles.
- **Mock Mode**: Includes a built-in mock data generator for instant preview without a database connection.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS
- **Visualization**: Recharts
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd spotistats-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Setup (Supabase)

The project is currently configured to run in **Demo Mode** using mock data located in `lib/mock-data.ts`. To connect to a real Supabase backend:

1. **Create a Supabase Project**: Go to [supabase.com](https://supabase.com) and start a new project.

2. **Setup Schema**:
   - Navigate to the SQL Editor in your Supabase dashboard.
   - Copy the contents of `supabase/schema.sql` from this project.
   - Run the SQL query to generate the required Tables and Row Level Security (RLS) policies.

3. **Environment Variables**:
   Create a `.env.local` file in the root directory with your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Connect the Client**:
   - Update `lib/api.ts` to toggle `USE_MOCK = false`.
   - Uncomment and configure the Supabase client initialization in the service layer.

## 📂 Project Structure

- **`app/`**: Next.js App Router pages.
  - `dashboard/`: Main user interface for stats.
  - `admin/`: Administration panel for system status.
- **`components/`**: Reusable UI components.
  - `charts/`: Recharts visualizations.
  - `layout/`: Sidebar and Dashboard wrappers.
- **`lib/`**: Utility functions, API service layer, and mock data.
- **`supabase/`**:
  - `schema.sql`: Database definitions.
  - `functions/`: Edge functions for cron jobs (data fetching).
- **`types/`**: TypeScript interfaces matching the database schema.

## 🤖 Edge Functions

The scraping logic resides in `supabase/functions/fetch_stats.ts`. This is designed to be deployed as a Supabase Edge Function and triggered via Cron schedules defined in the Supabase dashboard (e.g., every hour for Rank A songs).

## 📝 License

MIT
