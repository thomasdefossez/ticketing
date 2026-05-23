// Minimal stroke icons (Lucide-style, 1.5 stroke). Original art.
const Icon = ({ d, size = 16, stroke = 'currentColor', fill = 'none', sw = 1.6, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {d ? <path d={d} /> : children}
  </svg>
);

const Icons = {
  Dashboard: (p) => <Icon {...p}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></Icon>,
  Contacts: (p) => <Icon {...p}><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.5 3.7-5.5 7-5.5s6.2 2 7 5.5"/></Icon>,
  Subs: (p) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h10"/></Icon>,
  Billing: (p) => <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></Icon>,
  Claims: (p) => <Icon {...p}><path d="M4 5h16v10H8l-4 4z"/></Icon>,
  Logistics: (p) => <Icon {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></Icon>,
  Reports: (p) => <Icon {...p}><path d="M5 19V9M11 19V5M17 19v-7"/></Icon>,
  Admin: (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 14a7.97 7.97 0 0 0 0-4l1.6-1.3-2-3.5-2 .7a8 8 0 0 0-3.5-2L13 2h-2l-.5 1.9a8 8 0 0 0-3.5 2L5 5.2l-2 3.5L4.6 10a7.97 7.97 0 0 0 0 4L3 15.3l2 3.5 2-.7a8 8 0 0 0 3.5 2L11 22h2l.5-1.9a8 8 0 0 0 3.5-2l2 .7 2-3.5z"/></Icon>,
  Settings: (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 14a7.97 7.97 0 0 0 0-4l1.6-1.3-2-3.5-2 .7a8 8 0 0 0-3.5-2L13 2h-2l-.5 1.9a8 8 0 0 0-3.5 2L5 5.2l-2 3.5L4.6 10a7.97 7.97 0 0 0 0 4L3 15.3l2 3.5 2-.7a8 8 0 0 0 3.5 2L11 22h2l.5-1.9a8 8 0 0 0 3.5-2l2 .7 2-3.5z"/></Icon>,
  Search: (p) => <Icon {...p}><circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.5-3.5"/></Icon>,
  Pencil: (p) => <Icon {...p}><path d="M4 20h4l10.5-10.5a2.12 2.12 0 0 0-3-3L5 17v3z"/></Icon>,
  Sparkle: ({ size = 12, color = '#5B4FE8' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2.5 13.6 9 20 10.6 13.6 12.2 12 18.7 10.4 12.2 4 10.6 10.4 9z"/>
      <path d="M19 16l.8 2.4 2.4.8-2.4.8L19 22.4l-.8-2.4-2.4-.8 2.4-.8z" opacity=".75"/>
    </svg>
  ),
  Alert: ({ size = 12, color = '#F59E0B' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2 1 21h22zM12 9v6M12 17.5v.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  ChevronDown: (p) => <Icon {...p}><path d="m6 9 6 6 6-6"/></Icon>,
  ArrowRight: (p) => <Icon {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Icon>,
  ArrowUp: (p) => <Icon {...p}><path d="M12 19V5M5 12l7-7 7 7"/></Icon>,
  Euro: (p) => <Icon {...p}><path d="M18 7a7 7 0 1 0 0 10M4 10h10M4 14h10"/></Icon>,
  MapPin: (p) => <Icon {...p}><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></Icon>,
  Warn: (p) => <Icon {...p}><path d="M12 3 2 21h20zM12 10v5M12 18v.5"/></Icon>,
  Bold: (p) => <Icon {...p}><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/></Icon>,
  Italic: (p) => <Icon {...p}><path d="M10 5h8M6 19h8M14 5l-4 14"/></Icon>,
  Link: (p) => <Icon {...p}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></Icon>,
  Braces: (p) => <Icon {...p}><path d="M8 4c-2 0-3 1-3 3v3c0 1.5-1 2-2 2 1 0 2 .5 2 2v3c0 2 1 3 3 3M16 4c2 0 3 1 3 3v3c0 1.5 1 2 2 2-1 0-2 .5-2 2v3c0 2-1 3-3 3"/></Icon>,
  Paperclip: (p) => <Icon {...p}><path d="m21 11-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/></Icon>,
  Dots: (p) => <Icon {...p}><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></Icon>,
  Check: (p) => <Icon {...p}><path d="m5 13 5 5 9-12"/></Icon>,
  Plus: (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>,
  Send: (p) => <Icon {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></Icon>,
  Inbox: (p) => <Icon {...p}><path d="M3 13h5l1 3h6l1-3h5M3 13l3-8h12l3 8v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></Icon>,
};

window.Icons = Icons;
