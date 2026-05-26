import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { 
  BookOpen, 
  Calendar, 
  MessageSquare, 
  Mail, 
  Church, 
  Megaphone, 
  Image, 
  Video,
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
} from 'lucide-react';

export default function AdminDashboard({ stats, recentPrayers, upcomingEvents, latestAnnouncements, recentActivity }) {
  const statCards = [
    {
      name: 'Total Sermons',
      value: stats?.sermons || '0',
      description: 'Published sermons',
      change: '+12%',
      trend: 'up',
      icon: BookOpen,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      name: 'Upcoming Events',
      value: stats?.events || '0',
      description: 'Scheduled events',
      change: '+5',
      trend: 'up',
      icon: Calendar,
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      name: 'Prayer Requests',
      value: stats?.prayers || '0',
      description: 'Pending requests',
      change: '+8',
      trend: 'up',
      icon: MessageSquare,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      name: 'Contact Messages',
      value: stats?.contacts || '0',
      description: 'Unread messages',
      change: '-2',
      trend: 'down',
      icon: Mail,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
    {
      name: 'Total Ministries',
      value: stats?.ministries || '0',
      description: 'Active ministries',
      change: '+1',
      trend: 'up',
      icon: Church,
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
    },
    {
      name: 'Total Announcements',
      value: stats?.announcements || '0',
      description: 'Published posts',
      change: '+15%',
      trend: 'up',
      icon: Megaphone,
      color: 'bg-red-500',
      lightColor: 'bg-red-50',
      textColor: 'text-red-600',
    },
    {
      name: 'Gallery Albums',
      value: stats?.galleries || '0',
      description: 'Photo collections',
      change: '+3',
      trend: 'up',
      icon: Image,
      color: 'bg-pink-500',
      lightColor: 'bg-pink-50',
      textColor: 'text-pink-600',
    },
    {
      name: 'Livestream Status',
      value: stats?.livestreamStatus || 'Offline',
      description: 'Current status',
      change: 'Active',
      trend: 'up',
      icon: Video,
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-50',
      textColor: 'text-cyan-600',
    },
  ];

  return (
    <>
      <Head title="Admin Dashboard" />

      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
            return (
              <div
                key={stat.name}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className={`rounded-xl ${stat.lightColor} p-3`}>
                      <Icon className={`h-6 w-6 ${stat.textColor}`} />
                    </div>
                    <div
                      className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                        stat.trend === 'up'
                          ? 'bg-green-50 text-green-600'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      <TrendIcon className="h-3 w-3" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-bold text-zinc-900">{stat.value}</div>
                    <div className="mt-1 text-sm font-semibold text-zinc-900">{stat.name}</div>
                    <div className="mt-1 text-xs text-zinc-500">{stat.description}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Prayer Requests */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-zinc-900">Recent Prayer Requests</h2>
                <Link
                  href="/admin/prayer-requests"
                  className="text-sm font-medium text-[#12097f] hover:text-[#0d0664]"
                >
                  View all
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-zinc-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Request
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {(recentPrayers || [
                      { id: 1, name: 'John Doe', request: 'Prayer for healing', status: 'pending', date: '2 hours ago' },
                      { id: 2, name: 'Jane Smith', request: 'Family guidance', status: 'prayed', date: '5 hours ago' },
                      { id: 3, name: 'Anonymous', request: 'Financial breakthrough', status: 'pending', date: '1 day ago' },
                    ]).map((prayer) => (
                      <tr key={prayer.id} className="hover:bg-zinc-50">
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-zinc-900">
                          {prayer.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-zinc-600">
                          <div className="max-w-xs truncate">{prayer.request}</div>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                              prayer.status === 'prayed'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {prayer.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-500">
                          {prayer.date}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                          <button className="text-[#12097f] hover:text-[#0d0664]">
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-zinc-900">Upcoming Events</h2>
                <Link
                  href="/admin/events"
                  className="text-sm font-medium text-[#12097f] hover:text-[#0d0664]"
                >
                  View all
                </Link>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {(upcomingEvents || [
                    { id: 1, title: 'Sunday Worship', date: 'Dec 24, 2024', time: '9:00 AM' },
                    { id: 2, title: 'Youth Night', date: 'Dec 25, 2024', time: '6:30 PM' },
                    { id: 3, title: 'Bible Study', date: 'Dec 27, 2024', time: '7:00 PM' },
                  ]).map((event) => (
                    <div key={event.id} className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-green-100 text-green-600">
                        <span className="text-xs font-bold">DEC</span>
                        <span className="text-lg font-bold leading-none">24</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-zinc-900">{event.title}</h3>
                        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Announcements & Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Latest Announcements */}
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-zinc-900">Latest Announcements</h2>
              <Link
                href="/admin/announcements"
                className="text-sm font-medium text-[#12097f] hover:text-[#0d0664]"
              >
                View all
              </Link>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {(latestAnnouncements || [
                  { id: 1, title: 'Christmas Service Schedule', date: '2 hours ago', status: 'published' },
                  { id: 2, title: 'New Year Prayer Meeting', date: '5 hours ago', status: 'published' },
                  { id: 3, title: 'Youth Camp Registration', date: '1 day ago', status: 'draft' },
                ]).map((announcement) => (
                  <div key={announcement.id} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                      <Megaphone className="h-5 w-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-zinc-900">{announcement.title}</h3>
                        <span
                          className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                            announcement.status === 'published'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {announcement.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">{announcement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="border-b border-zinc-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-zinc-900">Recent Activity</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {(recentActivity || [
                  { id: 1, action: 'New user registered', user: 'John Doe', time: '5 min ago', type: 'user' },
                  { id: 2, action: 'Event updated', user: 'Admin', time: '1 hour ago', type: 'event' },
                  { id: 3, action: 'Sermon published', user: 'Pastor James', time: '2 hours ago', type: 'sermon' },
                  { id: 4, action: 'Prayer request received', user: 'Anonymous', time: '3 hours ago', type: 'prayer' },
                ]).map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        activity.type === 'user'
                          ? 'bg-blue-100'
                          : activity.type === 'event'
                          ? 'bg-green-100'
                          : activity.type === 'sermon'
                          ? 'bg-purple-100'
                          : 'bg-orange-100'
                      }`}
                    >
                      {activity.type === 'user' && <CheckCircle className="h-5 w-5 text-blue-600" />}
                      {activity.type === 'event' && <Calendar className="h-5 w-5 text-green-600" />}
                      {activity.type === 'sermon' && <BookOpen className="h-5 w-5 text-purple-600" />}
                      {activity.type === 'prayer' && <MessageSquare className="h-5 w-5 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-zinc-900">{activity.action}</h3>
                      <p className="mt-1 text-xs text-zinc-500">
                        by {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

AdminDashboard.layout = (page) => <AdminLayout header="Dashboard">{page}</AdminLayout>;
