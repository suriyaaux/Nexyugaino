import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  Clock,
  Edit2,
  FileText,
  HeartHandshake,
  Layers,
  LogOut,
  Moon,
  RefreshCw,
  Search,
  ShieldCheck,
  Tags,
  Users,
} from 'lucide-react';
import './HeroAdminMockup.css';

const SAMPLE_EVENTS = [
  {
    num: '01',
    initial: 'H',
    title: 'Hacksprint 2.0',
    venue: 'Bengaluru International Exhibition Centre (BIEC), Bengaluru',
    organizer: 'Qwok Tech',
    category: 'Technology',
    registrations: '0 / 9999',
    date: '17 Nov 2026 • 09:30:00',
  },
  {
    num: '02',
    initial: 'T',
    title: 'Tech & AI Innovators Global Summit 2026',
    venue: 'Bengaluru International Exhibition Centre (BIEC), Bengaluru',
    organizer: 'EV tech',
    category: 'Technology',
    registrations: '0 / 9999',
    date: '17 Nov 2026 • 09:30:00',
  },
  {
    num: '03',
    initial: 'T',
    title: 'Tech & AI Innovators Global Summit 2026',
    venue: 'Bengaluru International Exhibition Centre (BIEC), Bengaluru',
    organizer: 'EV tech',
    category: 'Technology',
    registrations: '0 / 9999',
    date: '17 Nov 2026 • 09:30:00',
  },
];

const NAV_GROUPS = [
  {
    label: 'CONTENT APPROVALS',
    items: [
      { title: 'Content Moderation & Approvals', Icon: ShieldCheck, active: false },
      { title: 'Needs Approval & Publish', Icon: HeartHandshake, active: false },
    ],
  },
  {
    label: 'KNOTNEX PLATFORM',
    items: [
      { title: 'Event Manage', Icon: Calendar, active: true },
      { title: 'Career', Icon: Briefcase, active: false },
      { title: 'Sheem Hub', Icon: Layers, active: false },
    ],
  },
  {
    label: 'ACCOUNT MANAGEMENT',
    items: [
      { title: 'Users & Org Upgrades', Icon: Building2, active: false },
      { title: 'User Categories & RBAC', Icon: Tags, active: false },
    ],
  },
  {
    label: 'FEED & MODERATION',
    items: [
      { title: 'Posts', Icon: FileText, active: false },
      { title: 'Reels', Icon: Activity, active: false },
      { title: 'Tickets clearance', Icon: Activity, active: false },
    ],
  },
  {
    label: 'BROADCAST & COMMUNICATION',
    items: [],
  },
];

export function HeroAdminMockup() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.72);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1320);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={viewportRef}
      className="admin-mockup-viewport"
      role="region"
      aria-label="KnotNex Admin platform dashboard preview"
    >
      <div
        className="admin-mockup-canvas"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Left Sidebar from AdminSidebar.tsx */}
        <aside className="am-sidebar" aria-hidden="true">
          <div className="am-sidebar-brand">
            <img
              src="/images/knotnex-logo.png"
              alt=""
              width={32}
              height={28}
              style={{ width: 32, height: 28, objectFit: 'contain' }}
            />
            <span className="am-brand-text">knotnex</span>
            <span className="am-brand-sub">admin</span>
          </div>

          <span className="am-collapse-btn">
            <ChevronLeft size={13} />
          </span>

          <div className="am-nav-tree">
            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="am-nav-group">
                <span className="am-nav-label">{group.label}</span>
                {group.items.map(({ title, Icon, active }) => (
                  <div key={title} className={`am-nav-pill${active ? ' active' : ''}`}>
                    <span className="am-nav-icon">
                      <Icon size={16} />
                    </span>
                    <span className="am-nav-title">{title}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="am-sidebar-footer">
            <span className="am-logout-pill">
              <LogOut size={12} />
              <span>Log out</span>
            </span>
          </div>
        </aside>

        {/* Main Panel from AdminDashboardShell.tsx + AdminTopHeader.tsx + EventManagementScreen.tsx */}
        <div className="am-main">
          <div className="am-top-header" aria-hidden="true">
            <div style={{ width: 24 }} />
            <div className="am-top-search">
              <Search size={14} />
              <span>Search events, jobs, schemes...</span>
            </div>
            <div className="am-top-actions">
              <span className="am-circle-btn">
                <Moon size={15} />
              </span>
              <span className="am-circle-btn">
                <Bell size={15} />
              </span>
              <div className="am-profile-pill">
                <span className="am-avatar">D</span>
                <div>
                  <div className="am-admin-name">Dharun Thangavel</div>
                  <div className="am-admin-role">Platform Admin</div>
                </div>
                <ChevronDown size={13} color="#6B7280" />
              </div>
            </div>
          </div>

          <div className="am-body">
            {/* 4 KPI Stat Cards */}
            <div className="am-stat-grid">
              <div className="am-stat-card">
                <span className="am-stat-icon">
                  <Users size={18} />
                </span>
                <div className="am-stat-info">
                  <span className="am-stat-label">Total Registrations</span>
                  <div className="am-stat-val-row">
                    <span className="am-stat-val">0</span>
                    <span className="am-stat-unit">Attendees</span>
                  </div>
                </div>
                <span className="am-stat-sub">0 Users</span>
              </div>

              <div className="am-stat-card">
                <span className="am-stat-icon">
                  <span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>₹</span>
                </span>
                <div className="am-stat-info">
                  <span className="am-stat-label">Total Revenue (INR)</span>
                  <div className="am-stat-val-row">
                    <span className="am-stat-val">₹0</span>
                  </div>
                </div>
                <span className="am-stat-sub">₹0 Recorded</span>
              </div>

              <div className="am-stat-card">
                <span className="am-stat-icon" style={{ background: '#F3F4F6', borderColor: '#E5E7EB', color: '#6B7280' }}>
                  <Clock size={18} />
                </span>
                <div className="am-stat-info">
                  <span className="am-stat-label">Pending Approval</span>
                  <div className="am-stat-val-row">
                    <span className="am-stat-val">0</span>
                    <span className="am-stat-unit">Events</span>
                  </div>
                </div>
              </div>

              <div className="am-stat-card">
                <span className="am-stat-icon">
                  <CheckCircle size={18} />
                </span>
                <div className="am-stat-info">
                  <span className="am-stat-label">Avg. Check-In Turnout</span>
                  <div className="am-stat-val-row">
                    <span className="am-stat-val">0.0%</span>
                    <span className="am-stat-unit">Rate</span>
                  </div>
                </div>
                <span className="am-stat-pill">0.0%</span>
              </div>
            </div>

            {/* Managed Events Table Console */}
            <div className="am-console-card">
              <div className="am-console-bar">
                <div className="am-console-left">
                  <div className="am-count-cluster">
                    <span className="am-count-num">3</span>
                    <span className="am-count-lbl">Managed Events</span>
                  </div>

                  <div className="am-filter-pills">
                    {[
                      { id: 'all', label: 'All Events (3)' },
                      { id: 'pending', label: 'Pending Verification (0)' },
                      { id: 'upcoming', label: 'Upcoming (0)' },
                      { id: 'ongoing', label: 'Ongoing (0)' },
                      { id: 'completed', label: 'Completed (3)' },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        className={`am-filter-btn${activeFilter === pill.id ? ' active' : ''}`}
                        onClick={() => setActiveFilter(pill.id)}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="am-console-right" aria-hidden="true">
                  <div className="am-table-search">
                    <Search size={13} />
                    <span>Search events by name, location, org...</span>
                  </div>
                  <span className="am-refresh-btn">
                    <RefreshCw size={13} />
                    <span>Refresh</span>
                  </span>
                </div>
              </div>

              <table className="am-table">
                <thead>
                  <tr>
                    <th style={{ textAlign: 'center', width: 42 }}>#</th>
                    <th>Event &amp; Organizer</th>
                    <th>Category</th>
                    <th>Verification Status</th>
                    <th>Registrations</th>
                    <th>Date / Schedule</th>
                    <th style={{ textAlign: 'center' }}>Approval &amp; Actions</th>
                    <th style={{ textAlign: 'center' }}>Active</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_EVENTS.map((ev) => (
                    <tr key={ev.num}>
                      <td style={{ textAlign: 'center', color: '#6B7280', fontWeight: 600 }}>
                        {ev.num}
                      </td>
                      <td>
                        <div className="am-event-cell">
                          <span className="am-event-thumb" aria-hidden="true">
                            {ev.initial}
                          </span>
                          <div>
                            <div className="am-event-title">{ev.title}</div>
                            <div className="am-event-venue">
                              {ev.venue} • <span className="am-event-org">{ev.organizer}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="am-cat-pill">{ev.category}</span>
                      </td>
                      <td>
                        <span className="am-verified-pill">
                          <CheckCircle size={11} strokeWidth={2.5} />
                          <span>Verified &amp; Live</span>
                        </span>
                      </td>
                      <td>
                        <div className="am-reg-wrap">
                          <div className="am-reg-row">
                            <span>{ev.registrations}</span>
                            <span style={{ color: '#6B7280' }}>0%</span>
                          </div>
                          <div className="am-reg-bar" />
                        </div>
                      </td>
                      <td style={{ color: '#4B5563', fontSize: 11.5 }}>{ev.date}</td>
                      <td>
                        <div className="am-actions-cell">
                          <span className="am-btn-view">View Details</span>
                          <span className="am-btn-edit">
                            <Edit2 size={10} />
                            <span>Edit</span>
                          </span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="am-toggle" aria-hidden="true" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
