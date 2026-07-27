<div align="center">
  <img src="public/images/logo-large.png" alt="Hope Church Australia Logo" width="150" />
  <h1>Hope Church Australia</h1>
  <p>A modern, responsive, and fully optimized website for Hope Church Australia located in Varsity Lakes, Gold Coast.</p>
</div>

---

## 📖 About The Project

Hope Church Australia is a multicultural family church. This project serves as their digital home, built to provide visitors with information about service times, leadership, community programs, beliefs, and giving options. It features a highly responsive design, smooth animations, and an intuitive user interface.

### Key Features
- **Fully Responsive Design**: Carefully crafted to look perfect on desktops, tablets, and smartphones using fluid typography and smart grid layouts.
- **Dynamic Animations**: Smooth scroll animations and reveal effects powered by Framer Motion.
- **Modern UI/UX**: Features a sticky navigation bar with a search overlay, full-bleed hero sections, and interactive hover states.
- **Fast Performance**: Built on Next.js 15 App Router for optimal Server-Side Rendering (SSR) and incredibly fast load times.

## 🛠️ Built With

- **[Next.js 15](https://nextjs.org/)** - React framework (App Router)
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Static typing
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first styling
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[Lucide React](https://lucide.dev/)** - Beautiful, consistent icons

## 📁 File Structure

```text
hope-church-australia/
├── public/                 # Static assets (images, fonts, etc.)
│   └── images/             # All project imagery and logos
├── src/                    # Application source code
│   ├── app/                # Next.js App Router files (layout, page, globals.css)
│   └── components/         # React components
│       ├── layout/         # Global layout components (Header, Footer)
│       ├── sections/       # Main page sections (Hero, Welcome, Beliefs, etc.)
│       └── shared/         # Reusable shared components (ScrollToTop, animations)
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You will need **Node.js** installed (version 18.17 or higher is recommended).

### Installation

1. **Clone the repository** (or download the project folder):
   ```bash
   git clone https://github.com/your-username/hope-church-australia.git
   cd hope-church-australia
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View the site**:
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📦 Build for Production

To build the application for production, run:

```bash
npm run build
```

Then, you can start the production server:

```bash
npm start
```

## 📄 License

This project is intended for use by Hope Church Australia. All rights reserved.
