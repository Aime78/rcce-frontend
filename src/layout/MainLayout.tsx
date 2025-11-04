import { type ReactNode } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

interface MainLayoutProps {
  children: ReactNode;
  title?: string;
  breadcrumbs?: { label: string; active?: boolean }[];
}

export default function MainLayout({
  children,
  title = "Dashboard 01",
  breadcrumbs = [{ label: "Home" }, { label: "Saas Dashboard", active: true }],
}: MainLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              {/* Page Title and Breadcrumbs */}
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-foreground">{title}</h1>
                <nav className="text-sm text-muted-foreground">
                  {breadcrumbs.map((crumb, index) => (
                    <span key={index}>
                      {index > 0 && <span className="mx-2">/</span>}
                      <span
                        className={
                          crumb.active
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }
                      >
                        {crumb.label}
                      </span>
                    </span>
                  ))}
                </nav>
              </div>

              {/* Page Content */}
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
