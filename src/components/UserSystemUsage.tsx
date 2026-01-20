import {
  Users,
  UserCheck,
  FileBarChart,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Sample data for User Activity by District
const userActivityData = [
  { month: "Jan", activity: 150 },
  { month: "Feb", activity: 180 },
  { month: "Mar", activity: 220 },
  { month: "Apr", activity: 280 },
  { month: "May", activity: 320 },
];

// Sample data for Submission Trends
const submissionTrendsData = [
  { date: "1", submissions: 20 },
  { date: "5", submissions: 35 },
  { date: "10", submissions: 28 },
  { date: "15", submissions: 45 },
  { date: "20", submissions: 38 },
  { date: "25", submissions: 50 },
  { date: "30", submissions: 42 },
];

// Top Performing Users
const topUsers = [
  { name: "Alice N.", value: 92, avatar: "AN" },
  { name: "John K.", value: 88, avatar: "JK" },
  { name: "Diane M.", value: 85, avatar: "DM" },
];

// User Feedback Data
const feedbackData = [
  { name: "Okay", value: 5, color: "#f59e0b" },
  { name: "Good", value: 15, color: "#10b981" },
  { name: "Poor", value: 10, color: "#ef4444" },
];

export default function UserSystemUsage() {
  return (
    <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          User & System Usage
        </h2>
        <span className="text-xs text-muted-foreground">
          Powered by NGO Forum
        </span>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Total Active Users
              </p>
              <p className="text-2xl font-bold text-foreground">318</p>
            </div>
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
              <Users className="text-white" size={16} />
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Frontline Workers Online Today
              </p>
              <p className="text-2xl font-bold text-foreground">86</p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <UserCheck className="text-white" size={16} />
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Reports Analyzed (Last 24h)
              </p>
              <p className="text-2xl font-bold text-foreground">1,052</p>
            </div>
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <FileBarChart className="text-white" size={16} />
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                System Uptime
              </p>
              <p className="text-2xl font-bold text-foreground">99.8%</p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Activity className="text-white" size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* User Activity by District */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            User Activity by District
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="activity"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Submission Trends */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Submission Trends
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={submissionTrendsData}>
                <defs>
                  <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="submissions"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#colorSubmissions)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Users */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Top Performing Users
          </h3>
          <div className="space-y-4">
            {topUsers.map((user, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">{user.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {user.value}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full"
                      style={{ width: `${user.value}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Feedback & App Quality */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            User Feedback & App Quality
          </h3>
          <div className="flex items-center justify-center h-48">
            <div className="w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={feedbackData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {feedbackData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">4.6/5</p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-muted-foreground">Good</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-muted-foreground">Okay</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-muted-foreground">Poor</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Common issues: <span className="text-foreground font-medium">slow sync, heavy to use, login issue</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Centers using apps
        </p>
      </div>
    </div>
  );
}
