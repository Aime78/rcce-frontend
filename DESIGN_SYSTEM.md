# RCCE Frontend Design System

> **Last Updated:** November 4, 2025
> **Purpose:** This document defines the design patterns, components, and styles used throughout the RCCE Health Surveillance Dashboard. All future features should follow these guidelines to maintain consistency.

---

## Table of Contents
1. [Color System](#color-system)
2. [Typography](#typography)
3. [Spacing & Layout](#spacing--layout)
4. [Components](#components)
5. [Charts & Data Visualization](#charts--data-visualization)
6. [Patterns & Best Practices](#patterns--best-practices)

---

## Color System

### Color Tokens
We use a token-based color system defined in `src/index.css` with support for light and dark modes:

```css
/* Primary Colors */
--primary: oklch(0.55 0.22 270)         /* Purple - Main brand color */
--primary-foreground: oklch(0.99 0 0)   /* White text on primary */

/* Background Colors */
--background: oklch(0.98 0.005 270)     /* Light purple-tinted background */
--foreground: oklch(0.2 0.015 270)      /* Dark text on background */

/* Card Colors */
--card: oklch(1 0 0)                    /* Pure white for cards */
--card-foreground: oklch(0.2 0.015 270) /* Dark text on cards */

/* Sidebar Colors */
--sidebar: oklch(0.55 0.22 270)         /* Purple sidebar background */
--sidebar-foreground: oklch(0.99 0 0)   /* White text on sidebar */

/* Accent & Secondary */
--secondary: oklch(0.96 0.01 270)       /* Light gray/purple */
--muted: oklch(0.96 0.01 270)           /* Muted backgrounds */
--muted-foreground: oklch(0.5 0.01 270) /* Muted text */

/* Borders & Inputs */
--border: oklch(0.92 0.01 270)          /* Subtle borders */
--input: oklch(0.96 0.01 270)           /* Input backgrounds */
```

### Semantic Chart Colors
Use these for data visualization:

```javascript
const chartColors = {
  primary: "#6366f1",    // Indigo - Main data series
  secondary: "#06b6d4",  // Cyan - Secondary data series
  tertiary: "#f97316",   // Orange - Tertiary data series
  success: "#10b981",    // Green - Positive metrics
  danger: "#ef4444",     // Red - Negative metrics/alerts
  warning: "#f59e0b",    // Amber - Warnings
  info: "#3b82f6",       // Blue - Information
}
```

### Usage Guidelines
- **Always use Tailwind color tokens:** `bg-background`, `text-foreground`, `bg-card`, etc.
- **Never hardcode colors** (except for charts using the semantic colors above)
- **For icon containers in stat cards:** Use direct colors like `bg-indigo-500`, `bg-cyan-500`, `bg-red-500`, `bg-yellow-500`

---

## Typography

### Font Family
```css
font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif
```

### Text Hierarchy

| Element | Tailwind Class | Use Case |
|---------|---------------|----------|
| Page Title | `text-3xl font-bold text-foreground` | Main page headings (e.g., "Dashboard 01") |
| Section Title | `text-lg font-semibold text-foreground` | Card/section headings |
| Subsection | `text-sm font-semibold text-muted-foreground uppercase tracking-wider` | Category labels (e.g., "MAIN") |
| Body Text | `text-sm text-foreground` | Regular content |
| Muted Text | `text-sm text-muted-foreground` | Secondary information, breadcrumbs |
| Small Text | `text-xs text-muted-foreground` | Legends, footnotes |
| Stats Value | `text-2xl font-bold text-foreground` | Metric values (large numbers) |
| Large Stats | `text-3xl font-bold text-foreground` | Primary KPIs |

---

## Spacing & Layout

### Container Pattern
All page content should follow this structure:

```tsx
<main className="flex-1 overflow-y-auto">
  <div className="p-8">
    <div className="max-w-7xl mx-auto">
      {/* Content here */}
    </div>
  </div>
</main>
```

### Grid Layouts
- **Stat cards:** `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`
- **Charts (3 columns):** `grid grid-cols-1 lg:grid-cols-3 gap-6`
- **Two-column sections:** `grid grid-cols-1 lg:grid-cols-2 gap-6`
- **Full-width charts:** Single column with `gap-6` spacing

### Spacing Scale
- Between sections: `space-y-6` or `gap-6`
- Card padding: `p-6`
- Button padding: `px-3 py-2` (medium) or `p-2` (small)
- Icon gaps: `gap-3` (with text) or `gap-2` (icon buttons)

---

## Components

### 1. Card Component
**Base Structure:**
```tsx
<div className="bg-card rounded-lg shadow-sm p-6 border border-border">
  {/* Card content */}
</div>
```

**Usage:**
- All data containers use this card pattern
- Consistent rounded corners (`rounded-lg`)
- Subtle shadow (`shadow-sm`)
- Border for definition (`border border-border`)

---

### 2. Stat Card Component
**Location:** `src/components/StatCard.tsx`

**Pattern:**
```tsx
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
```

**Color Pairings for Icons:**
- Indigo: `bg-indigo-500` (Primary metrics, revenue)
- Cyan: `bg-cyan-500` (User-related metrics)
- Red: `bg-red-500` (Negative metrics, alerts)
- Yellow: `bg-yellow-500` (Financial metrics, warnings)
- Green: `bg-green-500` (Success metrics, growth)

**Guidelines:**
- Always include an icon for visual hierarchy
- Use progress bars to show completion/capacity
- Change indicators should use green (↑) or red (↓) with appropriate colors

---

### 3. Button Component
**Standard Button:**
```tsx
<button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
  <Icon size={20} />
</button>
```

**Primary Button (if needed):**
```tsx
<button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg transition-colors">
  Action
</button>
```

**Guidelines:**
- Icon buttons: `p-2 rounded-lg`
- Text buttons: `px-3 py-2` or `px-4 py-2`
- Always include `transition-colors` for smooth hover effects
- Use `hover:bg-muted` for subtle hover states

---

### 4. Header Component
**Location:** `src/layout/Header.tsx`

**Pattern:**
- Fixed height: `h-16`
- Background: `bg-background`
- Sticky positioning: `sticky top-0 z-50`
- Border: `border-b border-border`

**Icon Buttons:**
- Size: `20px` icons
- Padding: `p-2`
- Hover: `hover:bg-muted`

---

### 5. Sidebar Component
**Location:** `src/layout/Sidebar.tsx`

**Pattern:**
- Width: `w-64`
- Background: `bg-sidebar`
- Border: `border-r border-sidebar-border`
- Text: `text-sidebar-foreground`

**Menu Items:**
- Hover: `hover:bg-sidebar-accent`
- Active state: Consider using `bg-sidebar-accent`
- Section headers: `text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider`

---

## Charts & Data Visualization

### Chart Library
**Recharts** - For all data visualizations

### Common Chart Patterns

#### 1. Pie/Donut Charts
```tsx
<PieChart>
  <Pie
    data={data}
    cx="50%"
    cy="50%"
    innerRadius={50}    // For donut charts
    outerRadius={80}
    paddingAngle={2}
    dataKey="value"
  >
    {data.map((entry, index) => (
      <Cell key={`cell-${index}`} fill={entry.color} />
    ))}
  </Pie>
</PieChart>
```

**Color Strategy:**
- Primary data: Use main color (e.g., `#6366f1`)
- Secondary/inactive: Use lighter shade (e.g., `#e0e7ff`)

#### 2. Line Charts
```tsx
<LineChart data={data}>
  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
  <XAxis dataKey="point" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line
    type="monotone"
    dataKey="value"
    stroke="#6366f1"
    strokeWidth={2}
  />
</LineChart>
```

**Guidelines:**
- Grid: `strokeDasharray="3 3"` with `stroke="#e5e7eb"`
- Line width: `strokeWidth={2}`
- Multiple lines: Use semantic chart colors

#### 3. Area Charts
```tsx
<AreaChart data={data}>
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
```

**Guidelines:**
- Always use gradient fills for visual depth
- Match stroke color to gradient
- Opacity: Start at 0.3, fade to 0

#### 4. Chart Container Heights
- Small charts: `h-40` (160px)
- Medium charts: `h-48` (192px)
- Large charts: `h-64` (256px)

Always wrap in `ResponsiveContainer`:
```tsx
<div className="h-48">
  <ResponsiveContainer width="100%" height="100%">
    {/* Chart here */}
  </ResponsiveContainer>
</div>
```

---

## Patterns & Best Practices

### 1. Breadcrumb Navigation
```tsx
<nav className="text-sm text-muted-foreground">
  <span>Home</span>
  <span className="mx-2">/</span>
  <span className="text-foreground">Current Page</span>
</nav>
```

### 2. Dropdown Selectors
```tsx
<select className="text-sm border border-border rounded-md px-2 py-1 bg-background">
  <option>Option 1</option>
</select>
```

### 3. Badge/Notification Indicators
```tsx
<span className="absolute top-1 right-1 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
  3
</span>
```

### 4. Progress Bars
```tsx
<div className="w-full bg-muted rounded-full h-1.5">
  <div
    className="bg-indigo-500 h-1.5 rounded-full"
    style={{ width: `${value}%` }}
  />
</div>
```

### 5. Icon + Text Pattern
```tsx
<div className="flex items-center gap-3">
  <span className="text-foreground/80">
    <Icon size={18} />
  </span>
  <span className="text-sm font-medium">Label</span>
</div>
```

### 6. Responsive Grid Pattern
```tsx
{/* Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Items */}
</div>
```

---

## Health Dashboard Specific Patterns

### 1. Disease/Case Metrics
- Use **indigo** for primary disease metrics
- Use **red** for alerts/active cases
- Use **green** for resolved/recovered cases
- Use **yellow** for districts affected

### 2. User/System Metrics
- Use **cyan** for user activity metrics
- Use **indigo** for system performance
- Use **green** for positive feedback
- Use **red** for poor ratings/issues

### 3. Geographic Data
- Always include a map visualization for district-level data
- Use choropleth maps with appropriate color scales
- Consider using a muted gray base with highlighted active regions

### 4. Trend Charts
- Show time-series data with line or area charts
- Always include time range selectors (7 days, 30 days, 90 days, etc.)
- Use multiple lines to compare different metrics

### 5. Ranking Lists (Top Performers)
- Use horizontal bar charts or progress bars
- Include user avatars or icons where appropriate
- Limit to top 5-10 items for clarity

---

## File Structure

```
src/
├── layout/
│   ├── MainLayout.tsx      # Main application layout
│   ├── Header.tsx           # Top navigation bar
│   └── Sidebar.tsx          # Side navigation menu
├── components/
│   ├── Dashboard.tsx        # Dashboard views
│   ├── StatCard.tsx         # Reusable stat card
│   └── ui/                  # Base UI components
├── index.css                # Design tokens & global styles
└── App.tsx                  # Main app entry point
```

---

## Checklist for New Features

When building new features, ensure:

- [ ] Uses color tokens from `index.css` (no hardcoded colors except charts)
- [ ] Follows card pattern with `bg-card rounded-lg shadow-sm p-6 border border-border`
- [ ] Uses correct spacing (gap-6 between sections, p-6 inside cards)
- [ ] Typography matches hierarchy (correct font sizes and weights)
- [ ] Buttons have hover states with transitions
- [ ] Charts use semantic colors from the chart palette
- [ ] Responsive grid layouts (mobile, tablet, desktop)
- [ ] Icons are consistent size (18-20px for most cases)
- [ ] Follows component patterns from existing codebase

---

## Resources

- **Tailwind CSS Documentation:** https://tailwindcss.com/docs
- **Recharts Documentation:** https://recharts.org/
- **Lucide Icons:** https://lucide.dev/
- **Color System:** OKLCH color space for consistent perception

---

## Maintenance

This design system should be updated whenever:
- New color tokens are added
- New component patterns emerge
- Breaking changes are made to existing patterns
- New best practices are established

**Owner:** Development Team
**Review Frequency:** Quarterly or with major feature releases
