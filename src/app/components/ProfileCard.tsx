import React from 'react';
import Image from 'next/image';

interface ProfileCardProps {
  name: string;
  title: string;
  avatar: string;
  coverImage: string;
  rating: number;
  hours: number;
  monthlyProjects: number;
  tag: string;
  theme?: 'dark' | 'light';
}

export default function ProfileCard({
  name,
  title,
  avatar,
  coverImage,
  rating,
  hours,
  monthlyProjects,
  tag,
  theme = 'dark'
}: ProfileCardProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`
        relative w-85 rounded-[28px] p-6 
        shadow-[0_20px_60px_rgba(0,0,0,0.3)]
        ${isDark ? 'bg-black' : 'bg-white'}
        transition-all duration-300 hover:scale-[1.02]
      `}
    >
      {/* Cover Image */}
      <div className="relative w-full h-37.5 rounded-[20px] overflow-hidden mb-2">
        <Image
          src={coverImage}
          alt="Cover"
          fill
          className="object-cover"
        />
        
        {/* Tag Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-full shadow-lg">
          {tag === 'Things' && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-700">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {tag === 'Sketch' && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-700">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          <span className="text-sm font-semibold text-gray-800">{tag}</span>
        </div>
      </div>

      {/* Avatar - Positioned separately, not inside cover */}
      <div className="flex items-end justify-between mb-4 -mt-8 px-2">
        <div className={`relative w-20 h-20 rounded-full overflow-hidden border-4 shadow-xl ${isDark ? 'border-black' : 'border-white'}`}>
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        
        {/* Gallery Icon - moved here for better alignment */}
        <button 
          className={`p-2.5 rounded-xl transition-all ${isDark ? 'bg-zinc-900 hover:bg-zinc-800' : 'bg-gray-100 hover:bg-gray-200'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            <rect x="3" y="3" width="7" height="7" rx="1.5"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5"/>
            <rect x="14" y="14" width="7" height="7" rx="1.5"/>
          </svg>
        </button>
      </div>

      {/* Profile Info */}
      <div className="mb-5">
        <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {name}
        </h2>
        <p className={`text-sm mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          {title}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Rating */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-1.5 mb-1">
            <svg width="16" height="16" viewBox="0 0 24 24" className="text-yellow-400 fill-yellow-400">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {rating.toFixed(1)}
            </span>
          </div>
          <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Rating
          </span>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-1.5 mb-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-500">
              <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 3V7M8 3V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              ${hours}
            </span>
          </div>
          <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            hours
          </span>
        </div>

        {/* Month */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-1.5 mb-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-purple-500">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 2V6M16 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {monthlyProjects}
            </span>
          </div>
          <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Month
          </span>
        </div>
      </div>

      {/* Button */}
      <button
        className={`
          w-full py-3.5 rounded-2x1 font-semibold text-base
          transition-all duration-200 active:scale-[0.98]
          ${isDark 
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30' 
            : 'bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-gray-300'
          }
        `}
      >
        Get In Touch
      </button>
    </div>
  );
}
