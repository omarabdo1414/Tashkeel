'use client';

import { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Maximize,
  Settings,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  BarChart3,
  MessageSquare,
  Calendar,
} from 'lucide-react';
import { useT } from '@/components/i18n/LocaleProvider';

function DashboardPreview() {
  const t = useT();
  const sidebarItems = [
    { icon: LayoutDashboard, label: t('demo.demoPreview.dashboard'), active: true },
    { icon: BookOpen, label: t('demo.demoPreview.myCourses') },
    { icon: ClipboardList, label: t('demo.demoPreview.assignments') },
    { icon: BarChart3, label: t('demo.demoPreview.grades') },
    { icon: MessageSquare, label: t('demo.demoPreview.messages') },
    { icon: Calendar, label: t('demo.demoPreview.calendar') },
    { icon: Settings, label: t('demo.demoPreview.settings') },
  ];
  return (
    <div className="absolute inset-0 flex bg-gray-50 text-start overflow-hidden">
      {/* Sidebar */}
      <div className="hidden sm:flex flex-col w-36 lg:w-44 bg-white border-s border-gray-200 py-4 px-2 shrink-0">
        <div className="px-2 mb-4">
          <span className="text-sm font-bold text-green-600">{t('common.brandName')}</span>
        </div>
        {sidebarItems.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 px-2 py-2 rounded-lg text-xs mb-0.5 ${
              item.active
                ? 'bg-green-50 text-green-700 font-medium'
                : 'text-gray-500'
            }`}
          >
            <item.icon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 p-3 sm:p-4 overflow-hidden">
        <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-3">
          {t('demo.demoPreview.welcomeBack')}
        </h3>

        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          {/* Continue Learning */}
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <p className="text-xs font-semibold text-gray-700 mb-2">{t('demo.demoPreview.continueLearning')}</p>
            <div className="flex gap-2">
              <div className="w-16 h-12 bg-linear-to-br from-green-400 to-green-600 rounded-lg shrink-0 flex items-center justify-center">
                <Play className="h-4 w-4 text-white fill-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">
                  {t('demo.demoPreview.dataStructures')}
                </p>
                <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-3/5 bg-green-500 rounded-full" />
                </div>
                <p className="text-[10px] text-gray-500 mt-1">{t('demo.demoPreview.progressComplete', { percent: 60 })}</p>
              </div>
            </div>
          </div>

          {/* Upcoming */}
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <p className="text-xs font-semibold text-gray-700 mb-2">{t('demo.demoPreview.upcoming')}</p>
            <div className="space-y-2">
              {[t('demo.demoPreview.assignmentDue'), t('demo.demoPreview.algorithmsQuiz')].map((task) => (
                <div key={task} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                  <p className="text-[11px] text-gray-600 truncate">{task}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Courses */}
        <p className="text-xs font-semibold text-gray-700 mb-2">{t('demo.demoPreview.myCourses')}</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { title: t('demo.demoPreview.webDev'), progress: 75, color: 'bg-green-500' },
            { title: t('demo.demoPreview.python'), progress: 40, color: 'bg-orange-500' },
            { title: t('demo.demoPreview.aiBasics'), progress: 20, color: 'bg-green-500' },
          ].map((course) => (
            <div
              key={course.title}
              className="bg-white rounded-lg p-2 shadow-sm border border-gray-100"
            >
              <div className="h-8 bg-linear-to-br from-green-100 to-orange-100 rounded mb-1.5" />
              <p className="text-[10px] font-medium text-gray-700 truncate">{course.title}</p>
              <div className="mt-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${course.color} rounded-full`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DemoVideoSection() {
  const t = useT();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (hasVideo) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(true);
    }
  };

  return (
    <section id="video-preview" className="py-16 bg-gray-50/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10">
          {t('demo.previewTitle')}
        </h2>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-900">
          {/* Video / Preview area */}
          <div className="relative aspect-video">
            <video
              ref={videoRef}
              className={`w-full h-full object-cover ${hasVideo ? 'block' : 'hidden'}`}
              controls={hasVideo}
              poster=""
              onLoadedData={() => setHasVideo(true)}
              onError={() => setHasVideo(false)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/assets/demo-video.mp4" type="video/mp4" />
            </video>

            {!hasVideo && (
              <>
                <DashboardPreview />
                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group z-10"
                    aria-label={t('demo.demoPreview.playDemoPreview')}
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-600 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 sm:h-10 sm:w-10 text-white fill-white ml-1" />
                    </div>
                  </button>
                )}
              </>
            )}
          </div>

          {/* Custom control bar (shown when no video file) */}
          {!hasVideo && (
            <div className="flex items-center gap-3 px-4 py-3 bg-gray-900 text-white text-sm">
              <button
                onClick={togglePlay}
                className="hover:text-green-400 transition-colors"
                aria-label={isPlaying ? t('demo.demoPreview.pause') : t('demo.demoPreview.play')}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 fill-current" />
                )}
              </button>
              <Volume2 className="h-5 w-5 text-gray-400" />
              <div className="hidden sm:block flex-1 h-1 bg-gray-700 rounded-full max-w-30">
                <div className="h-full w-1/3 bg-green-500 rounded-full" />
              </div>
              <span className="text-gray-400 text-xs">0:00 / 1:45</span>
              <Settings className="h-5 w-5 text-gray-400 ms-auto" />
              <Maximize className="h-5 w-5 text-gray-400" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
