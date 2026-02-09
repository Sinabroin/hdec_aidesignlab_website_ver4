'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { playdayData, playbookUsecases, playbookTrends, playbookPrompts, playbookHAI, activityData, GalleryItem } from '@/data/mockData';

type AdminTab = 'dashboard' | 'permissions' | 'content' | 'rounds' | 'logs' | 'tags' | 'archive';

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white py-6 sticky top-0 z-40 shadow-lg">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">운영자 관리 콘솔</h1>
                <p className="text-white/70 text-sm">AI 디자인랩 통합 관리 시스템</p>
              </div>
            </div>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              돌아가기
            </button>
          </div>
        </div>
      </div>

      {/* 탭 메뉴 */}
      <div className="bg-white border-b border-gray-200 sticky top-[88px] z-30">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'dashboard', label: '📊 대시보드', icon: '📊' },
              { id: 'archive', label: '📦 콘텐츠 아카이브', icon: '📦' },
              { id: 'permissions', label: '👥 권한 관리', icon: '👥' },
              { id: 'content', label: '📝 콘텐츠 관리', icon: '📝' },
              { id: 'rounds', label: '🎯 회차 운영', icon: '🎯' },
              { id: 'logs', label: '📋 로그 조회', icon: '📋' },
              { id: 'tags', label: '🏷️ 태그 관리', icon: '🏷️' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`py-3 px-4 font-semibold text-sm border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-gray-700 text-gray-900'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 컨텐츠 영역 */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-8">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'archive' && <ArchiveTab />}
        {activeTab === 'permissions' && <PermissionsTab />}
        {activeTab === 'content' && <ContentManagementTab />}
        {activeTab === 'rounds' && <RoundsManagementTab />}
        {activeTab === 'logs' && <LogsTab />}
        {activeTab === 'tags' && <TagsManagementTab />}
      </div>
    </div>
  );
}

// 대시보드 탭 (REQ6.7)
function DashboardTab() {
  const stats = [
    { label: 'HOME CTR', value: '12.5%', change: '+2.3%', trend: 'up' },
    { label: 'PlayDay 참여율', value: '68%', change: '+5.1%', trend: 'up' },
    { label: 'Playbook 다운로드', value: '234', change: '-3%', trend: 'down' },
    { label: 'ACE 활동 지표', value: '89', change: '+12%', trend: 'up' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">통합 대시보드</h2>
      
      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change} {stat.trend === 'up' ? '↑' : '↓'}
            </div>
          </div>
        ))}
      </div>

      {/* 최근 활동 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">최근 활동</h3>
        <div className="space-y-3">
          {[
            { action: 'PlayDay 3월 회차 생성', user: '운영진', time: '10분 전' },
            { action: '배너 "AI 트렌드 세미나" 게시', user: '운영진', time: '1시간 전' },
            { action: '신규 ACE 멤버 5명 추가', user: '운영진', time: '2시간 전' },
          ].map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <span className="font-semibold text-gray-900">{activity.action}</span>
                <span className="text-sm text-gray-600 ml-2">by {activity.user}</span>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 권한 관리 탭 (REQ6.3)
function PermissionsTab() {
  const [users, setUsers] = useState([
    { id: 1, name: '김철수', email: 'kim@company.com', role: 'R3', department: 'IT' },
    { id: 2, name: '이영희', email: 'lee@company.com', role: 'R2', department: 'Design' },
    { id: 3, name: '박민수', email: 'park@company.com', role: 'R1', department: 'Sales' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">권한 관리</h2>
        <button className="px-4 py-2 bg-[#87CEEB] text-white rounded-lg hover:bg-[#77BED5] transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          멤버 추가
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">이름</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">이메일</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">부서</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">권한</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작업</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.department}</td>
                <td className="px-6 py-4">
                  <select 
                    value={user.role}
                    className="px-3 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="R1">R1 (전사)</option>
                    <option value="R2">R2 (ACE)</option>
                    <option value="R3">R3 (운영진)</option>
                  </select>
                </td>
                <td className="px-6 py-4">
                  <button className="text-red-600 hover:text-red-800 text-sm font-semibold">
                    삭제
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 콘텐츠 관리 탭 (REQ6.2)
function ContentManagementTab() {
  const [selectedType, setSelectedType] = useState<'featured' | 'banners'>('featured');

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">콘텐츠 관리</h2>

      {/* 타입 선택 */}
      <div className="flex gap-4">
        <button
          onClick={() => setSelectedType('featured')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            selectedType === 'featured'
              ? 'bg-[#87CEEB] text-white'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-[#87CEEB]'
          }`}
        >
          대표 콘텐츠 편성
        </button>
        <button
          onClick={() => setSelectedType('banners')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            selectedType === 'banners'
              ? 'bg-[#87CEEB] text-white'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-[#87CEEB]'
          }`}
        >
          배너 관리
        </button>
      </div>

      {selectedType === 'featured' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* PlayDay 대표작 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">PlayDay 대표작</h3>
              <button className="text-sm text-[#87CEEB] hover:text-[#77BED5] font-semibold">
                편성 변경
              </button>
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                  <span className="text-gray-600 font-semibold">{i}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">AI 프로필 만들기</div>
                    <div className="text-sm text-gray-600">김지수 · 2024.03.15</div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Playbook 대표작 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Playbook 대표작</h3>
              <button className="text-sm text-[#87CEEB] hover:text-[#77BED5] font-semibold">
                편성 변경
              </button>
            </div>
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                  <span className="text-gray-600 font-semibold">{i}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">계약서 분석 자동화</div>
                    <div className="text-sm text-gray-600">ACE팀 · 2024.02.20</div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedType === 'banners' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">배너 목록</h3>
            <button className="px-4 py-2 bg-[#87CEEB] text-white rounded-lg hover:bg-[#77BED5] transition-colors">
              배너 추가
            </button>
          </div>
          <div className="divide-y">
            {[
              { title: 'AI 트렌드 세미나', range: '전사', period: '2024.02.10 ~ 2024.02.29', status: '활성' },
              { title: 'PlayDay 3월 모집', range: 'ACE', period: '2024.02.15 ~ 2024.03.01', status: '활성' },
            ].map((banner, idx) => (
              <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">{banner.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                        {banner.range}
                      </span>
                      <span>{banner.period}</span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        banner.status === '활성' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {banner.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm text-[#87CEEB] hover:text-[#77BED5] font-semibold">
                      수정
                    </button>
                    <button className="px-3 py-1 text-sm text-red-600 hover:text-red-800 font-semibold">
                      삭제
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 회차 운영 탭 (REQ6.4)
function RoundsManagementTab() {
  const [rounds, setRounds] = useState([
    { id: 3, name: '3월 PlayDay', startDate: '2024.03.01', endDate: '2024.03.15', status: '진행중', participants: 45 },
    { id: 2, name: '2월 PlayDay', startDate: '2024.02.01', endDate: '2024.02.15', status: '종료', participants: 52 },
    { id: 1, name: '1월 PlayDay', startDate: '2024.01.01', endDate: '2024.01.15', status: '종료', participants: 38 },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">PlayDay 회차 운영</h2>
        <button className="px-4 py-2 bg-[#87CEEB] text-white rounded-lg hover:bg-[#77BED5] transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          새 회차 생성
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">회차</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">기간</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">상태</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">참여자</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작업</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rounds.map((round) => (
              <tr key={round.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{round.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{round.startDate} ~ {round.endDate}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    round.status === '진행중' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {round.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{round.participants}명</td>
                <td className="px-6 py-4">
                  {round.status === '진행중' ? (
                    <button className="text-sm text-red-600 hover:text-red-800 font-semibold">
                      회차 종료
                    </button>
                  ) : (
                    <button className="text-sm text-gray-400 cursor-not-allowed">
                      종료됨
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 로그 조회 탭 (REQ6.5)
function LogsTab() {
  const [logType, setLogType] = useState<'download' | 'moderation'>('download');

  const downloadLogs = [
    { user: '김철수', file: '계약서_분석_가이드.pdf', type: '개별', date: '2024.02.09 14:23', ip: '192.168.1.100' },
    { user: '이영희', file: 'PlayDay_3월_자료.zip', type: 'ZIP', date: '2024.02.09 13:45', ip: '192.168.1.101' },
  ];

  const moderationLogs = [
    { action: '게시물 숨김', target: '부적절한 콘텐츠 포함', executor: '운영진', date: '2024.02.08 16:30', reason: '규정 위반' },
    { action: '댓글 삭제', target: '욕설 포함', executor: '운영진', date: '2024.02.07 10:15', reason: '커뮤니티 가이드 위반' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">감사 로그</h2>

      <div className="flex gap-4">
        <button
          onClick={() => setLogType('download')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            logType === 'download'
              ? 'bg-[#87CEEB] text-white'
              : 'bg-white border border-gray-300 text-gray-700'
          }`}
        >
          다운로드 로그
        </button>
        <button
          onClick={() => setLogType('moderation')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            logType === 'moderation'
              ? 'bg-[#87CEEB] text-white'
              : 'bg-white border border-gray-300 text-gray-700'
          }`}
        >
          삭제/숨김 로그
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {logType === 'download' ? (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">사용자</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">파일</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">유형</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">일시</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {downloadLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{log.user}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.file}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">{log.type}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-mono">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작업</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">대상</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">실행자</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">일시</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">사유</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {moderationLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded font-semibold">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{log.target}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.executor}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex justify-end">
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          로그 내보내기
        </button>
      </div>
    </div>
  );
}

// 태그 관리 탭 (REQ6.6)
function TagsManagementTab() {
  const [tags, setTags] = useState([
    { id: 1, name: 'AI', usage: 45, status: '활성' },
    { id: 2, name: '이미지생성', usage: 32, status: '활성' },
    { id: 3, name: '프로필', usage: 28, status: '활성' },
    { id: 4, name: '구버전', usage: 5, status: '비활성' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">태그 표준 관리</h2>
        <button className="px-4 py-2 bg-[#87CEEB] text-white rounded-lg hover:bg-[#77BED5] transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          새 태그 추가
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">태그명</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">사용 횟수</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">상태</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작업</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tags.map((tag) => (
              <tr key={tag.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-[#E8F6F8] text-[#4A90A4] rounded-full text-sm font-medium">
                    #{tag.name}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{tag.usage}회</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    tag.status === '활성' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {tag.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="text-sm text-[#87CEEB] hover:text-[#77BED5] font-semibold">
                      {tag.status === '활성' ? '비활성화' : '활성화'}
                    </button>
                    <button className="text-sm text-gray-600 hover:text-gray-800 font-semibold">
                      병합
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-blue-900">
          <strong>참고:</strong> 비활성화된 태그는 신규 선택 불가하지만, 기존 콘텐츠에는 계속 표시됩니다.
        </p>
      </div>
    </div>
  );
}

// 콘텐츠 아카이브 탭
function ArchiveTab() {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'author'>('date');

  // 모든 콘텐츠 통합
  const allContent = useMemo(() => {
    const contents: Array<GalleryItem & { section: string }> = [
      ...playdayData.map(item => ({ ...item, section: 'PlayDay' })),
      ...playbookUsecases.map(item => ({ ...item, section: 'Playbook 활용사례' })),
      ...playbookTrends.map(item => ({ ...item, section: 'Playbook 트렌드' })),
      ...playbookPrompts.map(item => ({ ...item, section: 'Playbook 프롬프트' })),
      ...playbookHAI.map(item => ({ ...item, section: 'Playbook HAI' })),
      ...activityData.map(item => ({ ...item, section: 'ACE 커뮤니티' })),
    ];
    return contents;
  }, []);

  // 필터링 및 정렬
  const filteredContent = useMemo(() => {
    let result = allContent;

    // 섹션 필터
    if (selectedSection !== 'all') {
      result = result.filter(item => item.section === selectedSection);
    }

    // 검색
    if (searchQuery) {
      result = result.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 정렬
    result.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return a.author.localeCompare(b.author);
      }
    });

    return result;
  }, [allContent, selectedSection, searchQuery, sortBy]);

  const sections = ['all', ...Array.from(new Set(allContent.map(item => item.section)))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">콘텐츠 아카이브</h2>
          <p className="text-sm text-gray-600 mt-1">
            전체 {allContent.length}개 · 필터링 결과 {filteredContent.length}개
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            내보내기
          </button>
        </div>
      </div>

      {/* 필터 및 검색 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        {/* 섹션 필터 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">섹션</label>
          <div className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => setSelectedSection(section)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  selectedSection === section
                    ? 'bg-[#87CEEB] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {section === 'all' ? '전체' : section}
              </button>
            ))}
          </div>
        </div>

        {/* 검색 및 정렬 */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">검색</label>
            <input
              type="text"
              placeholder="제목, 작성자, 설명으로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#87CEEB]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">정렬</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'author')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#87CEEB]"
            >
              <option value="date">최신순</option>
              <option value="author">작성자순</option>
            </select>
          </div>
        </div>
      </div>

      {/* 콘텐츠 목록 */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">섹션</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">제목</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작성자</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">날짜</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">카테고리</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">첨부</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">작업</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredContent.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  검색 결과가 없습니다.
                </td>
              </tr>
            ) : (
              filteredContent.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-[#E8F6F8] text-[#4A90A4] rounded text-xs font-semibold">
                      {item.section}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-600 line-clamp-1">{item.description}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.author}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.attachments && item.attachments.length > 0 ? (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        {item.attachments.length}개
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-sm text-[#87CEEB] hover:text-[#77BED5] font-semibold">
                        보기
                      </button>
                      <button className="text-sm text-gray-600 hover:text-gray-800 font-semibold">
                        숨김
                      </button>
                      <button className="text-sm text-red-600 hover:text-red-800 font-semibold">
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 태그 분석 */}
      {filteredContent.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">태그 분석</h3>
          <div className="flex flex-wrap gap-2">
            {Array.from(
              new Set(
                filteredContent
                  .flatMap(item => item.tags || [])
                  .filter(Boolean)
              )
            ).map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-[#E8F6F8] text-[#4A90A4] rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
