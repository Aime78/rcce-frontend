import { useState } from "react";
import {
  Home,
  ChevronDown,
  ChevronRight,
  Package,
  BarChart3,
  FileText,
  Wrench,
  Users,
  Settings,
} from "lucide-react";

interface MenuItemProps {
  label: string;
  icon: React.ReactNode;
  children?: { label: string; icon?: React.ReactNode }[];
  isActive?: boolean;
}

const MenuItem = ({ label, icon, children, isActive }: MenuItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren = children && children.length > 0;

  return (
    <div>
      <button
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors rounded-md group ${
          isActive ? "text-white" : "text-foreground hover:bg-muted"
        } ${hasChildren ? "cursor-pointer" : ""}`}
        style={isActive ? { backgroundColor: "#1DA87A" } : {}}
      >
        <div className="flex items-center gap-3">
          <span
            className={
              isActive
                ? "text-white"
                : "text-muted-foreground group-hover:text-foreground"
            }
          >
            {icon}
          </span>
          <span className="text-sm font-medium">{label}</span>
        </div>
        {hasChildren && (
          <span
            className={isActive ? "text-white/60" : "text-muted-foreground"}
          >
            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
      </button>

      {hasChildren && isOpen && (
        <div className="ml-4 mt-1 space-y-1">
          {children.map((child, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-md text-sm"
            >
              {child.icon && <span className="text-xs">{child.icon}</span>}
              <span>{child.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// const MenuSection = ({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) => {
//   return (
//     <div className="mb-6">
//       <h3 className="px-4 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
//         {title}
//       </h3>
//       <div className="space-y-1">{children}</div>
//     </div>
//   );
// };

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-border flex flex-col overflow-y-auto">
      {/* Logo/Brand */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary"
            style={{ backgroundColor: "#1DA87A" }}
          >
            <Package className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-foreground">RCCE</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {/* Navigation Items */}
        <div className="space-y-1">
          <MenuItem
            label="Dashboard"
            icon={<Home size={18} />}
            isActive={true}
          />
          <MenuItem label="Analytics" icon={<BarChart3 size={18} />} />
          <MenuItem label="Submissions" icon={<FileText size={18} />} />
          <MenuItem label="Tools" icon={<Wrench size={18} />} />
          <MenuItem label="Users" icon={<Users size={18} />} />
          <MenuItem label="Settings" icon={<Settings size={18} />} />
        </div>
        {/* <MenuSection title="MAIN">
        </MenuSection> */}
      </nav>
    </aside>
  );
}
