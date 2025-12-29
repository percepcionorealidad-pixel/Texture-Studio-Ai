
import React from 'react';

interface LayoutProps {
  sidebarContent: React.ReactNode;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ sidebarContent, children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0f172a]">
      {/* Side Header */}
      <aside className="w-full md:w-80 bg-[#1e293b] border-r border-slate-800 p-6 flex flex-col shrink-0">
        <div className="mb-8">
          <h1 className="text-3xl font-display italic font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            Texture Studio
          </h1>
          <p className="text-slate-400 text-sm mt-1">Generative design laboratory</p>
        </div>
        <nav className="flex-1 overflow-y-auto pr-2">
          {sidebarContent}
        </nav>
        <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500">
          Powered by Gemini AI & Design Theory
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
