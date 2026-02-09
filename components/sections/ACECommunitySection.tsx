import { useState } from 'react';
import GalleryCard from '@/components/GalleryCard';
import SectionHeader from '@/components/common/SectionHeader';
import WriteButton from '@/components/common/WriteButton';
import FilterButton from '@/components/common/FilterButton';
import { GalleryItem, activityData, notices, schedules, quickLinks } from '@/data/mockData';

type ActivityCategory = 'safety' | 'planning' | 'ai' | 'design' | 'all';

interface ACECommunitySectionProps {
  onWriteClick: (section: string) => void;
  onCardClick: (items: GalleryItem[], index: number) => void;
}

const categoryLabels: Record<ActivityCategory, string> = {
  all: '전체보기',
  safety: '안전',
  planning: '일정관리',
  ai: 'AI 시스템',
  design: '디자인'
};

export default function ACECommunitySection({ onWriteClick, onCardClick }: ACECommunitySectionProps) {
  const [category, setCategory] = useState<ActivityCategory>('all');

  const filteredData = category === 'all'
    ? activityData
    : activityData.filter(item => {
        const categoryMap: Record<string, ActivityCategory> = {
          'Safety': 'safety',
          'Planning': 'planning',
          'AI System': 'ai',
          'Design': 'design'
        };
        return categoryMap[item.category] === category;
      });

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-8">
        <SectionHeader
          title="ACE 커뮤니티"
          action={<WriteButton onClick={() => onWriteClick('activity')} />}
        />
      </div>

      {/* 공지사항 */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-[#87CEEB] to-[#B0E0E6] p-4">
          <h2 className="text-2xl font-bold text-white">📢 공지사항</h2>
        </div>
        <div className="p-6 space-y-4">
          {notices.map((notice, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4 flex-1">
                <span className={`${notice.badgeColor} text-white text-xs font-bold px-3 py-1 rounded`}>
                  {notice.badge}
                </span>
                <h3 className="font-semibold text-gray-900">{notice.title}</h3>
              </div>
              <span className="text-sm text-gray-500">{notice.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-gradient-to-br from-[#E8F6F8]/80 to-white rounded-lg border border-[#C1E7ED] p-6">
          <h3 className="text-lg font-bold text-[#87CEEB] mb-3">📅 이번 주 일정</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {schedules.map((schedule, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-[#87CEEB] mt-1">•</span>
                <span><strong>{schedule.date}</strong> - {schedule.event}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-[#C1E7ED]/80 to-white rounded-lg border border-[#87CEEB] p-6">
          <h3 className="text-lg font-bold text-[#87CEEB] mb-3">🎯 Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="text-[#87CEEB] hover:text-[#77BED5] hover:underline font-medium">
                  → {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 카테고리 필터 */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {(Object.keys(categoryLabels) as ActivityCategory[]).map((cat) => (
            <FilterButton
              key={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
            >
              {categoryLabels[cat]}
            </FilterButton>
          ))}
        </div>
      </div>

      {/* 갤러리 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {filteredData.map((item, index) => (
          <GalleryCard
            key={index}
            {...item}
            onClick={() => onCardClick(filteredData, index)}
          />
        ))}
      </div>
    </div>
  );
}
