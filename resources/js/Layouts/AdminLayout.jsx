import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import {
  LayoutDashboard,
  Users,
  UserCog,
  BookOpen,
  Calendar,
  Church,
  MessageSquare,
  Image,
  Megaphone,
  Mail,
  Video,
  BookMarked,
  Settings,
  LogOut,
  Menu,
  ChevronDown,
  Search,
  Bell,
  User,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Roles', href: '/admin/roles', icon: UserCog },
  { name: 'Sermons', href: '/admin/sermons', icon: BookOpen },
  { name: 'Events', href: '/admin/events', icon: Calendar },
  { name: 'Ministries', href: '/admin/ministries', icon: Church },
  { name: 'Prayer Requests', href: '/admin/prayer-requests', icon: MessageSquare },
  { name: 'Galleries', href: '/admin/galleries', icon: Image },
  { name: 'Announcements', href: '/admin/announcements', icon: Megaphone },
  { name: 'Contacts', href: '/admin/contacts', icon: Mail },
  { name: 'Livestreams', href: '/admin/livestreams', icon: Video },
  { name: 'Bible Verses', href: '/admin/bible-verses', icon: BookMarked },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children, header }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const { auth } = usePage().props;
  const pathname = usePage().url;

  const notifications = [
    { id: 1, message: 'New prayer request submitted', time: '5 min ago', unread: true },
    { id: 2, message: 'Event "Youth Night" updated', time: '1 hour ago', unread: true },
    { id: 3, message: 'New user registered', time: '2 hours ago', unread: false },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-[#12097f] transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
            <ApplicationLogo className="h-10 w-10 rounded-full" />
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-base font-semibold text-white">
                CJC Mission
              </span>
              <span className="text-[10px] uppercase tracking-wider text-white/60">
                Admin Panel
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-white/10 p-4">
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <span className="text-xs font-semibold text-white">
                    {auth.user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-semibold text-white">
                    {auth.user?.name}
                  </div>
                  <div className="text-xs text-white/50">{auth.user?.email}</div>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {userMenuOpen && (
                <div className="mt-2 space-y-1">
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white shadow-sm">
          <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-zinc-500 hover:text-zinc-900 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Page title */}
            {header && (
              <h1 className="text-xl font-semibold text-zinc-900">{header}</h1>
            )}

            {/* Search bar */}
            <div className="ml-auto hidden w-full max-w-md md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm focus:border-[#12097f] focus:outline-none focus:ring-1 focus:ring-[#12097f]"
                />
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className="relative rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500"></span>
                </button>

                {notificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-lg border border-zinc-200 bg-white shadow-lg">
                    <div className="border-b border-zinc-200 px-4 py-3">
                      <h3 className="font-semibold text-zinc-900">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`border-b border-zinc-100 px-4 py-3 hover:bg-zinc-50 ${
                            notification.unread ? 'bg-blue-50/50' : ''
                          }`}
                        >
                          <p className="text-sm text-zinc-900">{notification.message}</p>
                          <p className="mt-1 text-xs text-zinc-500">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-zinc-200 px-4 py-3 text-center">
                      <button className="text-sm font-medium text-[#12097f] hover:text-[#0d0664]">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* View Site Link */}
              <Link
                href="/"
                className="hidden text-sm font-medium text-zinc-600 hover:text-zinc-900 lg:block"
              >
                View Site
              </Link>

              {/* Profile dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-zinc-100"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#12097f] text-white">
                    <span className="text-sm font-semibold">
                      {auth.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden text-left lg:block">
                    <div className="text-sm font-semibold text-zinc-900">
                      {auth.user?.name}
                    </div>
                    <div className="text-xs text-zinc-500">Administrator</div>
                  </div>
                  <ChevronDown className="hidden h-4 w-4 text-zinc-500 lg:block" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-zinc-200 bg-white shadow-lg">
                    <div className="border-b border-zinc-200 px-4 py-3">
                      <div className="text-sm font-semibold text-zinc-900">{auth.user?.name}</div>
                      <div className="text-xs text-zinc-500">{auth.user?.email}</div>
                    </div>
                    <div className="py-2">
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        href="/admin/settings"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                      >
                        <Settings className="h-4 w-4" />
                        Settings
                      </Link>
                    </div>
                    <div className="border-t border-zinc-200 py-2">
                      <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
