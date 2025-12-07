import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Bell, GraduationCap, FileText, TrendingUp, ArrowRight } from 'lucide-react';

const WelcomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-emerald-50/40 flex flex-col">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-2xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 sm:p-10">
              {/* Logo & Brand */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 mb-4 shadow-lg shadow-teal-200">
                  <Bell className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-slate-800 mb-2">NotifyHub</h1>
                <p className="text-slate-500 text-sm">Your Student Opportunity Aggregator</p>
              </div>

              {/* Features Preview */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-teal-50/50 border border-teal-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Scholarships</p>
                    <p className="text-xs text-slate-500">Find funding opportunities</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Conference CFPs</p>
                    <p className="text-xs text-slate-500">Submit your research</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-violet-50/50 border border-violet-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Investor Opportunities</p>
                    <p className="text-xs text-slate-500">Fund your projects</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link to="/signup" className="block">
                  <Button className="w-full h-12 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-medium shadow-lg shadow-teal-200/50 transition-all hover:shadow-xl hover:shadow-teal-200/60 hover:-translate-y-0.5">
                    Sign Up
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link to="/login" className="block">
                  <Button
                    variant="outline"
                    className="w-full h-12 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-all"
                  >
                    Log In
                  </Button>
                </Link>
              </div>

              {/* Footer */}
              <p className="text-center text-xs text-slate-400 mt-8">
                Stay updated with opportunities that matter to you
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
