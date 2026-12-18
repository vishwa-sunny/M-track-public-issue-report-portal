# Mtrack — Public Issue Reporting Portal

<p>
  <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/">
    <img src="https://img.shields.io/badge/Open%20Live%20Demo-5b8f91?style=for-the-badge&logo=github&logoColor=white" alt="Open Live Demo">
  </a>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
</p>

Mtrack helps citizens report, track, and resolve local infrastructure issues. It includes photo evidence, category selection, map-based location capture, complaint tracking, and an admin dashboard.

## Website Preview

<table>
  <tr>
    <td width="50%">
      <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/">
        <img src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg" alt="Infrastructure maintenance" width="100%">
      </a>
    </td>
    <td width="50%">
      <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/submit">
        <img src="https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg" alt="Public sanitation issue" width="100%">
      </a>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/submit">
        <img src="https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg" alt="Public health issue" width="100%">
      </a>
    </td>
    <td width="50%">
      <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/track">
        <img src="https://images.pexels.com/photos/1152359/pexels-photo-1152359.jpeg" alt="Parks and recreation issue" width="100%">
      </a>
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://vishwa-sunny.github.io/M-track-public-issue-report-portal/">
    <strong>Explore the live Mtrack website</strong>
  </a>
</p>

## Features

- Report road, water, electricity, sanitation, health, transport, and other public issues
- Attach photos and pin the exact location on an interactive map
- Track complaint status using a complaint ID
- View complaint progress and administrative updates
- Secure admin login and complaint-management dashboard
- Responsive interface for desktop and mobile devices
- Supabase-backed persistent complaint data

## Open the Project

### Live website

**[Open Mtrack](https://vishwa-sunny.github.io/M-track-public-issue-report-portal/)**

GitHub Pages must be enabled for the repository and set to deploy from **GitHub Actions**.

### Run locally

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## Environment Variables

Create a `.env` file for local development:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
