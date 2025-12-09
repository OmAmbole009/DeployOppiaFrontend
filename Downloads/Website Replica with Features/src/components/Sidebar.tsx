import { useState } from 'react';

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Progress');

  const menuItems = [
    'Home',
    'Goals',
    'Progress',
    'Community Lessons'
  ];

  return (
    <aside className="fixed left-6 top-24 w-36 bg-white rounded-lg shadow-md p-4">
      <nav className="space-y-3">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => setActiveItem(item)}
            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
              activeItem === item
                ? 'bg-teal-50 text-teal-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
