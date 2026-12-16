const icons = {
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />,
  Email: <><rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></>,
  LinkedIn: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM5 9h3v10H5zm1.5-4.7a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5ZM10 9v10h3v-5.4c0-2.8 3.2-2.9 3.2 0V19h3v-6.1c0-4.8-4.5-5-6.3-2.6V9Z"/>,
  GitHub: <path fill="currentColor" stroke="none" d="M12 1C5.92 1 1 5.94 1 12.04c0 4.88 3.15 9.02 7.52 10.48.55.1.75-.24.75-.53v-2.06c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.69 2.57 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.45-.28-5.02-1.23-5.02-5.46 0-1.21.43-2.2 1.13-2.97-.11-.28-.49-1.41.11-2.93 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.52.23 2.65.12 2.93.7.77 1.13 1.76 1.13 2.97 0 4.24-2.58 5.18-5.03 5.45.4.35.75 1.02.75 2.06v3.02c0 .29.2.64.76.53A11.04 11.04 0 0 0 23 12.04C23 5.94 18.08 1 12 1Z"/>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}