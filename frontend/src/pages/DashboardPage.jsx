import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockScholarships, mockCFPs, mockInvestorOpportunities } from '../data/mock';
import Navbar from '../components/Navbar';
import FeedCard from '../components/FeedCard';
import { GraduationCap, FileText, TrendingUp, Bell, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';

const DashboardPage = () => {
  const { user } = useAuth();

  const sections = [
    {
      key: 'scholarships',
      title: 'Scholarship Opportunities',
      description: 'Latest scholarships matching your profile',
      icon: GraduationCap,
      data: mockScholarships,
      color: 'teal',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600',
      borderColor: 'border-teal-200'
    },
    {
      key: 'cfp',
      title: 'Conference Call for Papers',
      description: 'Upcoming conference submission deadlines',
      icon: FileText,
      data: mockCFPs,
      color: 'amber',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-200'
    },
    {
      key: 'investors',
      title: 'Investor & Funding Opportunities',
      description: 'Project funding and investment opportunities',
      icon: TrendingUp,
      data: mockInvestorOpportunities,
      color: 'violet',
      bgColor: 'bg-violet-50',
      iconColor: 'text-violet-600',
      borderColor: 'border-violet-200'
    }
  ];

  const activeSections = sections.filter(
    (section) => user?.preferences?.[section.key]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                Welcome back, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-slate-500 mt-1">Here are your latest opportunities</p>
            </div>
            <Button
              variant="outline"
              className="self-start sm:self-auto flex items-center gap-2 rounded-xl border-slate-200 hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* No Preferences Selected State */}
        {activeSections.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
              <Bell className="h-8 w-8 text-slate-400" />
            </div>
            <h2 className="text-xl font-semibold text-slate-700 mb-2">
              No notifications selected
            </h2>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">
              You haven't selected any notification preferences yet. Visit your profile to
              choose the types of opportunities you want to see.
            </p>
            <Button
              onClick={() => (window.location.href = '/profile')}
              className="rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600"
            >
              Go to Profile Settings
            </Button>
          </div>
        )}

        {/* Dashboard Sections */}
        <div className="space-y-10">
          {activeSections.map((section) => {
            const Icon = section.icon;

            return (
              <section key={section.key}>
                {/* Section Header */}
                <div className={`flex items-center gap-3 mb-6 p-4 rounded-2xl ${section.bgColor} border ${section.borderColor}`}>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm`}>
                    <Icon className={`h-5 w-5 ${section.iconColor}`} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">{section.title}</h2>
                    <p className="text-sm text-slate-500">{section.description}</p>
                  </div>
                  <div className="ml-auto">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${section.bgColor} ${section.iconColor}`}>
                      {section.data.length} new
                    </span>
                  </div>
                </div>

                {/* Feed Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.data.map((item) => (
                    <FeedCard
                      key={item.id}
                      item={item}
                      categoryColor={section.color}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Stats Summary */}
        {activeSections.length > 0 && (
          <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500 mb-4">Your Opportunity Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeSections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.key}
                    className={`flex items-center gap-3 p-4 rounded-xl ${section.bgColor} border ${section.borderColor}`}
                  >
                    <Icon className={`h-8 w-8 ${section.iconColor}`} />
                    <div>
                      <p className="text-2xl font-bold text-slate-800">{section.data.length}</p>
                      <p className="text-xs text-slate-500">{section.title.split(' ')[0]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
