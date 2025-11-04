import StatCard from "./StatCard";
import {
  BarChart3,
  Users,
  TrendingUp,
  FileText,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

// Data for charts
const recurringRevenueData = [
  { name: "Active", value: 70, color: "#6366f1" },
  { name: "Inactive", value: 30, color: "#e0e7ff" },
];

const netRevenueData = [
  { name: "Active", value: 76, color: "#06b6d4" },
  { name: "Inactive", value: 24, color: "#cffafe" },
];

const monthlyOrdersData = [
  { month: "Jan", value: 25 },
  { month: "Feb", value: 20 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 30 },
  { month: "May", value: 45 },
  { month: "Jun", value: 50 },
  { month: "July", value: 45 },
  { month: "Aug", value: 40 },
  { month: "Sep", value: 48 },
  { month: "Oct", value: 42 },
  { month: "Nov", value: 38 },
  { month: "Dec", value: 35 },
];

const netRetentionData = [
  { point: 1, cancel: 10, expansion: 15, contraction: 25 },
  { point: 2, cancel: 20, expansion: 25, contraction: 20 },
  { point: 3, cancel: 15, expansion: 18, contraction: 30 },
  { point: 4, cancel: 25, expansion: 22, contraction: 25 },
  { point: 5, cancel: 18, expansion: 28, contraction: 20 },
  { point: 6, cancel: 30, expansion: 20, contraction: 35 },
  { point: 7, cancel: 20, expansion: 25, contraction: 28 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Revenue"
          value="19.89K"
          change="+6%"
          isPositive={true}
          icon={BarChart3}
          iconColor="bg-indigo-500"
          progressValue={40}
          progressColor="bg-indigo-500"
        />
        <StatCard
          title="New Users"
          value="684"
          change="+15%"
          isPositive={true}
          icon={Users}
          iconColor="bg-cyan-500"
          progressValue={60}
          progressColor="bg-cyan-500"
        />
        <StatCard
          title="Profit"
          value="246"
          change="+8%"
          isPositive={false}
          icon={TrendingUp}
          iconColor="bg-red-500"
          progressValue={30}
          progressColor="bg-red-500"
        />
        <StatCard
          title="Invoices"
          value="$4.20M"
          change="+18%"
          isPositive={false}
          icon={FileText}
          iconColor="bg-yellow-500"
          progressValue={50}
          progressColor="bg-yellow-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recurring Revenue */}
        <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Recurring Revenue
          </h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-foreground">$345.89K</span>
            <span className="text-sm text-red-500 flex items-center gap-1">
              ↓ 12% last month
            </span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={recurringRevenueData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {recurringRevenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Net Revenue */}
        <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Net Revenue
          </h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-foreground">$256.8K</span>
            <span className="text-sm text-green-500 flex items-center gap-1">
              ↑ 24% last month
            </span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={netRevenueData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {netRevenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Orders */}
        <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">
              Monthly Orders
            </h3>
            <select className="text-sm border border-border rounded-md px-2 py-1 bg-background">
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </div>
          <div className="mb-4">
            <div className="flex gap-6">
              <div>
                <p className="text-2xl font-bold text-indigo-600">67.39%</p>
                <p className="text-xs text-muted-foreground">Electronics</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-500">59.78%</p>
                <p className="text-xs text-muted-foreground">Home Decores</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-pink-500">45.38%</p>
                <p className="text-xs text-muted-foreground">Clothes</p>
              </div>
            </div>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyOrdersData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Net Retention Chart */}
      <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-6">
          Net Retention (this week)
        </h3>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Cancel</p>
            <p className="text-2xl font-bold text-foreground">$6.8K</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Expansion</p>
            <p className="text-2xl font-bold text-foreground">$4.74K</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Contraction</p>
            <p className="text-2xl font-bold text-foreground">$2.8K</p>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={netRetentionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="point" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="cancel"
                stroke="#6366f1"
                strokeWidth={2}
                name="Cancel"
              />
              <Line
                type="monotone"
                dataKey="expansion"
                stroke="#f97316"
                strokeWidth={2}
                name="Expansion"
              />
              <Line
                type="monotone"
                dataKey="contraction"
                stroke="#06b6d4"
                strokeWidth={2}
                name="Contraction"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
