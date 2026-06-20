# Student Toolkit

Student Toolkit is a portfolio-quality academic productivity web app built with Next.js, TypeScript, Tailwind CSS, and the App Router. It gives students a clean SaaS-style dashboard for everyday academic calculations and planning.

## Live Link

Add your deployed Vercel URL here:

```text
https://your-vercel-url.vercel.app
```

## Features

- Professional dark SaaS interface with glassmorphism cards, polished spacing, and responsive layout.
- CGPA Calculator with multiple semesters, SGPA, credits, weighted CGPA, percentage estimate, performance labels, copy action, PDF export, and reset.
- Attendance Calculator with current percentage, required attendance target, classes to attend, safe misses, insights, copy action, PDF export, and reset.
- Percentage Calculator with grade labels, validation, insights, copy action, PDF export, and reset.
- Study Time Planner with exam date, subject count, daily study hours, total available hours, suggested hours per subject, study rhythm, PDF export, and reset.
- Exam Countdown Planner with exam name, exam date, days remaining, hours remaining, motivational progress indicator, recommended daily study hours, PDF export, and reset.
- Premium empty states for calculators before input is provided.
- Number-count animations for key result values.
- Loading skeletons while calculations update.
- localStorage persistence to restore previous calculator inputs after refresh.
- Toast notifications for copied results, PDF export, and resets.
- Keyboard shortcuts: `Enter` acknowledges updated calculations and `Ctrl + R` / `Command + R` resets the active calculator.
- Premium slide-out mobile navigation.
- FAQ section for formulas, privacy, and pricing.
- GitHub repository footer button.
- Trust section, creator section, professional footer, SEO metadata, Open Graph metadata, Twitter metadata, and structured data.
- Web app manifest and favicon metadata.
- No database, no paid APIs, and ready for the Vercel free plan.

## Required Trial Task Details

- Button labelled exactly `Built for Digital Heroes`
- Button links to `https://digitalheroesco.com/`
- Shows `Aryan Mandavgode`
- Shows `aryanmandavgode@gmail.com`
- Includes creator information: `Designed & Developed by Aryan Mandavgode`, `Computer Engineering Student`, and `Founder of ARYONIX`

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Lucide React icons
- Browser-local calculations

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Start the production server:

```bash
npm run start
```

## Deploying to Vercel

1. Push the project to a public GitHub repository.
2. Open Vercel and choose **Add New Project**.
3. Import the GitHub repository.
4. Keep the default framework preset as **Next.js**.
5. Leave environment variables empty. The app does not require paid APIs or a database.
6. Click **Deploy**.
7. Add the generated Vercel URL to the `Live Link` section above.

## Project Structure

```text
src/app
  layout.tsx
  page.tsx
  globals.css
src/components
  Button.tsx
  Footer.tsx
  InputField.tsx
  ResultCard.tsx
  SectionHeader.tsx
  ToolCard.tsx
src/components/calculators
  AttendanceCalculator.tsx
  CalculatorShell.tsx
  CGPACalculator.tsx
  ExamCountdownPlanner.tsx
  PercentageCalculator.tsx
  StudyPlanner.tsx
src/lib
  calculators.ts
public
  favicon.svg
```

## Submission Checklist

- [x] Professional hero section with stat cards
- [x] Five working tools
- [x] Premium empty states
- [x] Copy-to-clipboard actions
- [x] Export result as PDF option
- [x] Reset functionality
- [x] Trust section
- [x] Creator and contact information
- [x] SEO, Open Graph, Twitter metadata, and structured data
- [x] Favicon and web app manifest
- [x] localStorage input restore
- [x] Toast notifications
- [x] Keyboard shortcuts
- [x] Slide-out mobile navigation
- [x] FAQ section
- [x] GitHub repository button
- [x] Mobile responsive at 320px, 375px, 768px, 1024px, and 1440px
- [x] Vercel free-plan ready
