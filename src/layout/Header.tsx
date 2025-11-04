import { useState } from "react";
import {
  Menu,
  Search,
  Maximize2,
  Moon,
  Bell,
  MessageSquare,
  Settings,
  ChevronDown,
  MoreVertical,
} from "lucide-react";

export default function Header() {
  const [language] = useState("English");

  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Menu Toggle */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Menu size={20} />
        </button>

        {/* Language Selector */}
        <div className="relative">
          <button className="flex items-center gap-2 text-foreground hover:bg-muted px-3 py-2 rounded-lg transition-colors">
            <span className="text-sm font-medium">{language}</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Search size={20} />
        </button>

        {/* Fullscreen */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Maximize2 size={20} />
        </button>

        {/* Dark Mode Toggle */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Moon size={20} />
        </button>

        {/* Notifications */}
        <button className="relative text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
            3
          </span>
        </button>

        {/* Messages */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <MessageSquare size={20} />
        </button>

        {/* User Avatar */}
        <button className="ml-2">
          <img
            src="https://ui-avatars.com/api/?name=User&background=667eea&color=fff&size=128"
            alt="User"
            className="w-8 h-8 rounded-full ring-2 ring-border"
          />
        </button>

        {/* More Menu */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <MoreVertical size={20} />
        </button>

        {/* Settings */}
        <button className="text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
