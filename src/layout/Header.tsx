import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-end px-6 sticky top-0 z-50">
      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative text-foreground hover:bg-muted p-2 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
            3
          </span>
        </button>

        {/* User Avatar */}
        <button className="ml-2">
          <img
            src="https://ui-avatars.com/api/?name=User&background=1DA87A&color=fff&size=128"
            alt="User"
            className="w-8 h-8 rounded-full ring-2 ring-border"
          />
        </button>
      </div>
    </header>
  );
}
