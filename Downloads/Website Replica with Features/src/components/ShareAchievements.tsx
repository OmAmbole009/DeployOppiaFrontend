import { Share2 } from 'lucide-react';

export function ShareAchievements() {
  const handleShare = (platform: string) => {
    const message = "Check out my achievements on Oppla!";
    const urls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`
    };
    
    if (urls[platform]) {
      window.open(urls[platform], '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Share2 className="text-teal-700" size={20} />
        <h3 className="text-lg text-gray-800">Share Your Achievements</h3>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <button
          onClick={() => handleShare('facebook')}
          className="bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg transition-colors"
        >
          Facebook
        </button>
        <button
          onClick={() => handleShare('twitter')}
          className="bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-lg transition-colors"
        >
          Twitter
        </button>
        <button
          onClick={() => handleShare('linkedin')}
          className="bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg transition-colors"
        >
          LinkedIn
        </button>
      </div>
    </div>
  );
}
