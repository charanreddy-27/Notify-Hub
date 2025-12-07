import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import {
  User,
  Mail,
  Lock,
  GraduationCap,
  FileText,
  TrendingUp,
  Check,
  Eye,
  EyeOff
} from 'lucide-react';

const ProfilePage = () => {
  const { user, updatePreferences } = useAuth();
  const [preferences, setPreferences] = useState(user?.preferences || {});
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePreferenceChange = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
    setSaveStatus(null);
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const result = updatePreferences(preferences);
    
    if (result.success) {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } else {
      setSaveStatus('error');
    }
    
    setIsLoading(false);
  };

  const preferenceOptions = [
    {
      key: 'scholarships',
      label: 'Consolidated Scholarship Notices',
      description: 'Get notified about scholarship opportunities from universities worldwide',
      icon: GraduationCap,
      color: 'teal'
    },
    {
      key: 'cfp',
      label: 'Conference Call for Papers (CFP)',
      description: 'Stay updated on research submission deadlines and academic conferences',
      icon: FileText,
      color: 'amber'
    },
    {
      key: 'investors',
      label: 'Investor / Project Funding Opportunities',
      description: 'Discover funding opportunities for your projects and startups',
      icon: TrendingUp,
      color: 'violet'
    }
  ];

  const colorClasses = {
    teal: {
      bg: 'bg-teal-50',
      border: 'border-teal-200',
      icon: 'text-teal-600',
      iconBg: 'bg-teal-100',
      checked: 'border-teal-500 bg-teal-50'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      icon: 'text-amber-600',
      iconBg: 'bg-amber-100',
      checked: 'border-amber-500 bg-amber-50'
    },
    violet: {
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      icon: 'text-violet-600',
      iconBg: 'bg-violet-100',
      checked: 'border-violet-500 bg-violet-50'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Profile Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account and notification preferences</p>
        </div>

        <div className="space-y-6">
          {/* Account Information Card */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <User className="h-5 w-5 text-slate-500" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Name Field */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-400" />
                  Name
                </Label>
                <Input
                  value={user?.name || ''}
                  disabled
                  className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-600"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" />
                  Email
                </Label>
                <Input
                  value={user?.email || ''}
                  disabled
                  className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-600"
                />
              </div>

              {/* Change Password Field */}
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium flex items-center gap-2">
                  <Lock className="h-4 w-4 text-slate-400" />
                  Change Password (optional)
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-12 rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="text-xs text-slate-500">Leave blank to keep your current password</p>
              </div>
            </CardContent>
          </Card>

          {/* Notification Preferences Card */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-slate-800">Notification Preferences</CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                Select the types of notifications you want to receive. Your dashboard will update accordingly.
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {preferenceOptions.map((option) => {
                  const Icon = option.icon;
                  const colors = colorClasses[option.color];
                  const isChecked = preferences[option.key];

                  return (
                    <label
                      key={option.key}
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        isChecked
                          ? colors.checked
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => handlePreferenceChange(option.key)}
                        className="mt-1 border-slate-300 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                      />
                      <div className={`flex-shrink-0 h-10 w-10 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
                        <Icon className={`h-5 w-5 ${colors.icon}`} />
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-slate-700">{option.label}</span>
                        <p className="text-sm text-slate-500 mt-0.5">{option.description}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex items-center justify-end gap-4">
            {saveStatus === 'success' && (
              <div className="flex items-center gap-2 text-emerald-600">
                <Check className="h-5 w-5" />
                <span className="text-sm font-medium">Changes saved successfully!</span>
              </div>
            )}
            <Button
              onClick={handleSave}
              disabled={isLoading}
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-medium shadow-lg shadow-teal-200/50 transition-all hover:shadow-xl hover:shadow-teal-200/60 hover:-translate-y-0.5"
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
