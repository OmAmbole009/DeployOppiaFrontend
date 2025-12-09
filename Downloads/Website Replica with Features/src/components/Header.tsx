import { ChevronDown, User } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-teal-700 text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-lg">Oppla</h1>
        <span className="text-gray-300">&gt;</span>
        <span className="text-sm">Learner Dashboard</span>
      </div>

      <nav className="flex items-center gap-6">
        <button className="flex items-center gap-1 text-sm hover:text-gray-200">
          LEARN <ChevronDown size={16} />
        </button>
        <button className="flex items-center gap-1 text-sm hover:text-gray-200">
          ABOUT <ChevronDown size={16} />
        </button>
        <button className="flex items-center gap-1 text-sm hover:text-gray-200">
          GET INVOLVED <ChevronDown size={16} />
        </button>
        <button className="text-sm hover:text-gray-200">
          DONATE
        </button>
        
        <button className="flex items-center gap-1 px-3 py-1 border border-white rounded text-sm hover:bg-teal-600">
          ENGLISH <ChevronDown size={16} />
        </button>
        
        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-teal-700 hover:bg-gray-100">
          <User size={20} />
        </button>
      </nav>
    </header>
  );
}