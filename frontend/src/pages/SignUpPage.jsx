import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Bell, ArrowLeft, GraduationCap, FileText, TrendingUp, Eye, EyeOff } from 'lucide-react';

const SignUpPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [preferences, setPreferences] = useState({
    scholarships: false,
    cfp: false,
    investors: false
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handlePreferenceChange = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!preferences.scholarships && !preferences.cfp && !preferences.investors) {
      setError('Please select at least one notification preference');
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const result = signup(name, email, password, preferences);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  const preferenceOptions = [
    {
      key: 'scholarships',
      label: 'Consolidated Scholarship Notices',
      description: 'Get notified about scholarship opportunities',
      icon: GraduationCap,
      color: 'teal'
    },
    {
      key: 'cfp',
      label: 'Conference Call for Papers (CFP)',
      description: 'Stay updated on research submission deadlines',
      icon: FileText,
      color: 'amber'
    },
    {
      key: 'investors',
      label: 'Investor / Project Funding Opportunities',
      description: 'Discover funding and investment opportunities',
      icon: TrendingUp,
      color: 'violet'
    }
  ];

  const colorClasses = {
    teal: {
      bg: 'bg-teal-50',
      border: 'border-teal-200',
      icon: 'text-teal-600',
      checked: 'border-teal-500 bg-teal-50'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      icon: 'text-amber-600',
      checked: 'border-amber-500 bg-amber-50'
    },
    violet: {
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      icon: 'text-violet-600',
      checked: 'border-violet-500 bg-violet-50'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-emerald-50/40 flex flex-col">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-2xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4 pt-8 px-8">
              {/* Back Link */}
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors mb-4 group"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to home
              </Link>

              {/* Logo */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-slate-800">Create Account</CardTitle>
              </div>
              <p className="text-slate-500 text-sm">Join NotifyHub and never miss an opportunity</p>
            </CardHeader>

            <CardContent className="px-8 pb-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Error Message */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                    {error}
                  </div>
                )}

                {/* Name Input */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-700 font-medium">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
                </div>

                {/* Preferences Section */}
                <div className="space-y-3 pt-2">
                  <Label className="text-slate-700 font-medium">Choose the type of notifications you want:</Label>
                  <div className="space-y-3">
                    {preferenceOptions.map((option) => {
                      const Icon = option.icon;
                      const colors = colorClasses[option.color];
                      const isChecked = preferences[option.key];

                      return (
                        <label
                          key={option.key}
                          className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            isChecked
                              ? colors.checked
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => handlePreferenceChange(option.key)}
                            className="mt-0.5 border-slate-300 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Icon className={`h-4 w-4 ${colors.icon}`} />
                              <span className="font-medium text-slate-700 text-sm">{option.label}</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{option.description}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-medium shadow-lg shadow-teal-200/50 transition-all hover:shadow-xl hover:shadow-teal-200/60 hover:-translate-y-0.5 mt-6"
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>

                {/* Login Link */}
                <p className="text-center text-sm text-slate-500">
                  Already have an account?{' '}
                  <Link to="/login" className="text-teal-600 hover:text-teal-700 font-medium">
                    Log in
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
