import { useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Sample data for different time periods
const diseaseTrendsData7Days = [
  { period: "Mon", cholera: 12, measles: 8, malaria: 15 },
  { period: "Tue", cholera: 18, measles: 12, malaria: 22 },
  { period: "Wed", cholera: 25, measles: 20, malaria: 18 },
  { period: "Thu", cholera: 32, measles: 28, malaria: 25 },
  { period: "Fri", cholera: 28, measles: 24, malaria: 30 },
  { period: "Sat", cholera: 22, measles: 18, malaria: 35 },
  { period: "Sun", cholera: 16, measles: 14, malaria: 28 },
  { period: "Mon+", cholera: 20, measles: 16, malaria: 24 },
  { period: "Tue+", cholera: 26, measles: 22, malaria: 20 },
  { period: "Wed+", cholera: 30, measles: 26, malaria: 18 },
];

const diseaseTrendsData30Days = [
  { period: "Week 1", cholera: 45, measles: 32, malaria: 58 },
  { period: "Week 2", cholera: 62, measles: 48, malaria: 72 },
  { period: "Week 3", cholera: 78, measles: 65, malaria: 84 },
  { period: "Week 4", cholera: 95, measles: 82, malaria: 68 },
  { period: "Week 5", cholera: 88, measles: 76, malaria: 52 },
  { period: "Week 6", cholera: 72, measles: 58, malaria: 46 },
];

const diseaseTrendsData90Days = [
  { period: "Jan", cholera: 120, measles: 85, malaria: 145 },
  { period: "Feb", cholera: 95, measles: 110, malaria: 168 },
  { period: "Mar", cholera: 145, measles: 135, malaria: 185 },
  { period: "Apr", cholera: 178, measles: 158, malaria: 162 },
  { period: "May", cholera: 195, measles: 182, malaria: 140 },
  { period: "Jun", cholera: 162, measles: 165, malaria: 125 },
  { period: "Jul", cholera: 135, measles: 142, malaria: 158 },
  { period: "Aug", cholera: 108, measles: 118, malaria: 175 },
  { period: "Sep", cholera: 125, measles: 135, malaria: 192 },
];

const diseaseTrendsData1Year = [
  { period: "Jan", cholera: 85, measles: 95, malaria: 120 },
  { period: "Feb", cholera: 115, measles: 82, malaria: 145 },
  { period: "Mar", cholera: 142, measles: 125, malaria: 168 },
  { period: "Apr", cholera: 165, measles: 155, malaria: 185 },
  { period: "May", cholera: 185, measles: 178, malaria: 195 },
  { period: "Jun", cholera: 158, measles: 162, malaria: 172 },
  { period: "Jul", cholera: 125, measles: 138, malaria: 145 },
  { period: "Aug", cholera: 95, measles: 112, malaria: 125 },
  { period: "Sep", cholera: 112, measles: 125, malaria: 158 },
  { period: "Oct", cholera: 135, measles: 148, malaria: 175 },
  { period: "Nov", cholera: 158, measles: 165, malaria: 188 },
  { period: "Dec", cholera: 142, measles: 152, malaria: 165 },
];

// Sample data for User Satisfaction
// Simplified User Satisfaction Data (3 segments only)
const userSatisfactionData = [
  { name: "5 stars", value: 75, color: "#1DA87A" }, // Primary green - most satisfied
  { name: "3 stars", value: 20, color: "#fbbf24" }, // Neutral yellow - somewhat satisfied
  { name: "1 star", value: 5, color: "#ef4444" }, // Red - dissatisfied
];

const COLORS = ["#1DA87A", "#F5AA31", "#ef4444"];

// Sample data for Feedback Entries Per District
const districtFeedbackData = [
  { district: "Nyagatare", entries: 2500 },
  { district: "Gisagara", entries: 1800 },
  { district: "Huye", entries: 2600 },
  { district: "Nyamasheke", entries: 2800 },
  { district: "Karongi", entries: 3000 },
  { district: "Rutsiro", entries: 2700 },
  { district: "Rusizi", entries: 2900 },
  { district: "Rubavu", entries: 2700 },
];

// Sample data for Monthly Active Users
const monthlyActiveUsersData = [
  { month: "Jan", users: 28 },
  { month: "Feb", users: 32 },
  { month: "Mar", users: 35 },
  { month: "Apr", users: 33 },
  { month: "May", users: 38 },
  { month: "Jun", users: 42 },
  { month: "Jul", users: 40 },
  { month: "Aug", users: 45 },
  { month: "Sep", users: 48 },
  { month: "Oct", users: 46 },
  { month: "Nov", users: 50 },
  { month: "Dec", users: 49 },
];

type TimePeriod = "7days" | "30days" | "90days" | "1year";

export default function DiseaseAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("90days");

  const getChartData = () => {
    switch (selectedPeriod) {
      case "7days":
        return diseaseTrendsData7Days;
      case "30days":
        return diseaseTrendsData30Days;
      case "90days":
        return diseaseTrendsData90Days;
      case "1year":
        return diseaseTrendsData1Year;
      default:
        return diseaseTrendsData90Days;
    }
  };

  return (
    <>
      <div className="bg-white flex items-center justify-between py-4 border-b border-border mb-6 px-8">
        <h2 className="text-xl font-semibold text-foreground">Overview</h2>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-muted transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"
              />
            </svg>
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-muted transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Date Range
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-muted transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"
              />
            </svg>
            Export
          </button>
        </div>
      </div>
      <div className="px-8">
        {/* Stat Cards - Left: Disease Analytics, Right: User & System Usage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Disease Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Total Suspected Cases
                </p>
                <p className="text-2xl font-bold text-foreground">2,154</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +12.5%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Active Outbreaks
                </p>
                <p className="text-2xl font-bold text-foreground">6</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="text-red-500" size={12} />
                  <span className="text-xs text-red-500 font-medium">
                    -8.3%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Resolved Cases
                </p>
                <p className="text-2xl font-bold text-foreground">1,980</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +24.8%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Districts Affected
                </p>
                <p className="text-2xl font-bold text-foreground">8 / 30</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +6.7%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* User & System Usage Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Frontline Workers Online Today
                </p>
                <p className="text-2xl font-bold text-foreground">86</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +15.2%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Overall user satisfaction
                </p>
                <p className="text-2xl font-bold text-foreground">99.8%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +2.1%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Reports Analyzed (Last 24h)
                </p>
                <p className="text-2xl font-bold text-foreground">1,052</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="text-red-500" size={12} />
                  <span className="text-xs text-red-500 font-medium">
                    -3.4%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 border border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Total Active Users
                </p>
                <p className="text-2xl font-bold text-foreground">318</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="text-green-500" size={12} />
                  <span className="text-xs text-green-500 font-medium">
                    +18.9%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
          {/* Disease Trends - Full Width */}
          <div className="col-span-4 bg-white rounded-lg shadow-sm p-6 border border-border mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground">
                Disease Trends
              </h3>
              <div className="flex items-center gap-1 text-xs">
                <button
                  onClick={() => setSelectedPeriod("7days")}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    selectedPeriod === "7days"
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  style={
                    selectedPeriod === "7days"
                      ? { backgroundColor: "#1DA87A" }
                      : {}
                  }
                >
                  7 days
                </button>
                <button
                  onClick={() => setSelectedPeriod("30days")}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    selectedPeriod === "30days"
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  style={
                    selectedPeriod === "30days"
                      ? { backgroundColor: "#1DA87A" }
                      : {}
                  }
                >
                  30 days
                </button>
                <button
                  onClick={() => setSelectedPeriod("90days")}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    selectedPeriod === "90days"
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  style={
                    selectedPeriod === "90days"
                      ? { backgroundColor: "#1DA87A" }
                      : {}
                  }
                >
                  90 days
                </button>
                <button
                  onClick={() => setSelectedPeriod("1year")}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    selectedPeriod === "1year"
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  style={
                    selectedPeriod === "1year"
                      ? { backgroundColor: "#1DA87A" }
                      : {}
                  }
                >
                  1 year
                </button>
              </div>
            </div>

            {/* Disease Line Chart - Full Width */}
            <div className="w-full">
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={getChartData()}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorCholera"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#1DA87A"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#1DA87A"
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorMeasles"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#fb7185"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#fb7185"
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorMalaria"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#67e8f9"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#67e8f9"
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="period"
                      tick={{ fontSize: 12, fill: "#6b7280" }}
                      tickLine={false}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#6b7280" }}
                      tickLine={false}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(255, 255, 255, 0.98)",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        boxShadow:
                          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                        padding: "12px",
                      }}
                      labelStyle={{
                        color: "#111827",
                        fontWeight: "600",
                        marginBottom: "8px",
                        fontSize: "13px",
                      }}
                      itemStyle={{
                        color: "#6b7280",
                        fontSize: "12px",
                        padding: "2px 0",
                      }}
                      formatter={(value: number) => [`${value} cases`, ""]}
                    />
                    <Legend
                      wrapperStyle={{
                        paddingTop: "20px",
                        fontSize: "12px",
                      }}
                      iconType="circle"
                    />
                    <Area
                      type="natural"
                      dataKey="cholera"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fill="url(#colorCholera)"
                      name="Cholera"
                      dot={{
                        fill: "#6366f1",
                        strokeWidth: 2,
                        r: 4,
                        stroke: "#fff",
                      }}
                      activeDot={{
                        r: 6,
                        stroke: "#6366f1",
                        strokeWidth: 3,
                        fill: "#fff",
                      }}
                      animationDuration={800}
                    />
                    <Area
                      type="natural"
                      dataKey="measles"
                      stroke="#f97316"
                      strokeWidth={2.5}
                      fill="url(#colorMeasles)"
                      name="Measles"
                      dot={{
                        fill: "#f97316",
                        strokeWidth: 2,
                        r: 4,
                        stroke: "#fff",
                      }}
                      activeDot={{
                        r: 6,
                        stroke: "#f97316",
                        strokeWidth: 3,
                        fill: "#fff",
                      }}
                      animationDuration={800}
                    />
                    <Area
                      type="natural"
                      dataKey="malaria"
                      stroke="#06b6d4"
                      strokeWidth={2.5}
                      fill="url(#colorMalaria)"
                      name="Malaria"
                      dot={{
                        fill: "#06b6d4",
                        strokeWidth: 2,
                        r: 4,
                        stroke: "#fff",
                      }}
                      activeDot={{
                        r: 6,
                        stroke: "#06b6d4",
                        strokeWidth: 3,
                        fill: "#fff",
                      }}
                      animationDuration={800}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="col-span-2 bg-white rounded-lg shadow-sm p-6 border border-border mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
              {/* User Satisfaction */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-4">
                  User Satisfaction
                </h3>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={userSatisfactionData}
                        cx="50%"
                        cy="45%"
                        labelLine={false}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        animationDuration={800}
                      >
                        {userSatisfactionData.map((_entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.98)",
                          border: "1px solid #e5e7eb",
                          borderRadius: "12px",
                          boxShadow:
                            "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                          padding: "12px",
                        }}
                        formatter={(value: number) => [
                          `${value}%`,
                          "Satisfaction",
                        ]}
                      />
                      <Legend
                        verticalAlign="bottom"
                        height={36}
                        wrapperStyle={{
                          fontSize: "13px",
                          paddingTop: "20px",
                        }}
                        iconType="circle"
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout - Bar Chart and Monthly Active Users */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Column - Feedback Entries Per District Bar Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Feedback Entries Per District
            </h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={districtFeedbackData}
                  margin={{ top: 5, right: 5, left: 5, bottom: 60 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="district"
                    tick={{
                      fontSize: 11,
                      fill: "#6b7280",
                      textAnchor: "end",
                    }}
                    tickLine={false}
                    axisLine={{ stroke: "#e5e7eb" }}
                    angle={-45}
                    height={60}
                    interval={0}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    tickLine={false}
                    axisLine={{ stroke: "#e5e7eb" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.98)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow:
                        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      padding: "12px",
                    }}
                    labelStyle={{
                      color: "#111827",
                      fontWeight: "600",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                    itemStyle={{
                      color: "#6b7280",
                      fontSize: "12px",
                      padding: "2px 0",
                    }}
                  />
                  <Legend
                    wrapperStyle={{
                      paddingTop: "20px",
                      fontSize: "12px",
                    }}
                    iconType="circle"
                  />
                  <Bar
                    dataKey="entries"
                    fill="#1DA87A"
                    name="Entries"
                    radius={[8, 8, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column - Monthly Active Users Line Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Monthly Active Users
            </h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyActiveUsersData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1DA87A" stopOpacity={0.3} />
                      <stop
                        offset="95%"
                        stopColor="#1DA87A"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    tickLine={false}
                    axisLine={{ stroke: "#e5e7eb" }}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    tickLine={false}
                    axisLine={{ stroke: "#e5e7eb" }}
                    label={{
                      value: "Number of Users",
                      angle: -90,
                      position: "insideLeft",
                      style: { fontSize: 12, fill: "#6b7280" },
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.98)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow:
                        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      padding: "12px",
                    }}
                    labelStyle={{
                      color: "#111827",
                      fontWeight: "600",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                    itemStyle={{
                      color: "#6b7280",
                      fontSize: "12px",
                      padding: "2px 0",
                    }}
                    formatter={(value: number) => [`${value} users`, ""]}
                  />
                  <Area
                    type="natural"
                    dataKey="users"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#colorUsers)"
                    name="Active Users"
                    dot={{
                      fill: "#6366f1",
                      strokeWidth: 2,
                      r: 4,
                      stroke: "#fff",
                    }}
                    activeDot={{
                      r: 6,
                      stroke: "#6366f1",
                      strokeWidth: 3,
                      fill: "#fff",
                    }}
                    animationDuration={800}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* User System Charts */}

        {/* Combined Bottom Section */}
      </div>
    </>
  );
}
