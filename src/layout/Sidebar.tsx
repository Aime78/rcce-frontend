import { useState } from "react";
import {
  Home,
  ChevronDown,
  ChevronRight,
  Package,
  Settings,
  Component as ComponentIcon,
  FileText,
  Grid3x3,
  ShoppingBag,
  FileStack,
  Lock,
  Menu as MenuIcon,
} from "lucide-react";

interface MenuItemProps {
  label: string;
  icon: React.ReactNode;
  children?: { label: string; icon?: React.ReactNode }[];
}

const MenuItem = ({ label, icon, children }: MenuItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren = children && children.length > 0;

  return (
    <div>
      <button
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2.5 text-sidebar-foreground hover:bg-sidebar-accent transition-colors rounded-md group ${
          hasChildren ? "cursor-pointer" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-sidebar-foreground/80 group-hover:text-sidebar-foreground">
            {icon}
          </span>
          <span className="text-sm font-medium">{label}</span>
        </div>
        {hasChildren && (
          <span className="text-sidebar-foreground/60">
            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
      </button>

      {hasChildren && isOpen && (
        <div className="ml-4 mt-1 space-y-1">
          {children.map((child, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-4 py-2 text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors rounded-md text-sm"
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

const MenuSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="mb-6">
      <h3 className="px-4 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
        {title}
      </h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
};

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col overflow-y-auto">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <Package className="text-sidebar-primary-foreground" size={20} />
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">
            Solic
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {/* MAIN Section */}
        <MenuSection title="MAIN">
          <MenuItem
            label="Dashboard"
            icon={<Home size={18} />}
            children={[
              { label: "Sass Dashboard" },
              { label: "Manufacturing Dashboard" },
              { label: "Analytics Dashboard" },
              { label: "Retail Dashboard" },
              { label: "Logistics Dashboard" },
            ]}
          />
        </MenuSection>

        {/* UI KIT Section */}
        <MenuSection title="UI KIT">
          <MenuItem
            label="Bootstrap"
            icon={<Settings size={18} />}
            children={[{ label: "Alerts" }, { label: "Buttons" }]}
          />
          <MenuItem
            label="Components"
            icon={<ComponentIcon size={18} />}
            children={[{ label: "Accordion" }, { label: "Tabs" }]}
          />
          <MenuItem
            label="Forms"
            icon={<FileText size={18} />}
            children={[{ label: "Form Elements" }, { label: "Form Layouts" }]}
          />
          <MenuItem
            label="Tables"
            icon={<Grid3x3 size={18} />}
            children={[{ label: "Basic Table" }, { label: "Data Table" }]}
          />
        </MenuSection>

        {/* PRE BUILD PAGES Section */}
        <MenuSection title="PRE BUILD PAGES">
          <MenuItem
            label="Ecommerce"
            icon={<ShoppingBag size={18} />}
            children={[
              { label: "Products" },
              { label: "Product Details" },
              { label: "Orders" },
              { label: "Customers" },
            ]}
          />
          <MenuItem
            label="Pages"
            icon={<FileStack size={18} />}
            children={[{ label: "Profile" }, { label: "Settings" }]}
          />
        </MenuSection>

        {/* MISC PAGES Section */}
        <MenuSection title="MISC PAGES">
          <MenuItem
            label="Authentication"
            icon={<Lock size={18} />}
            children={[
              { label: "Login" },
              { label: "Register" },
              { label: "Forgot Password" },
            ]}
          />
          <MenuItem
            label="Menu-levels"
            icon={<MenuIcon size={18} />}
            children={[
              { label: "Level 1.1" },
              { label: "Level 1.2" },
              { label: "Level 1.3" },
            ]}
          />
        </MenuSection>

        {/* GENERAL Section */}
        <MenuSection title="GENERAL">
          <MenuItem label="Settings" icon={<Settings size={18} />} />
        </MenuSection>
      </nav>
    </aside>
  );
}
