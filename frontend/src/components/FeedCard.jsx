import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Calendar, Building2, ExternalLink } from 'lucide-react';

const FeedCard = ({ item, categoryColor = 'teal' }) => {
  const colorClasses = {
    teal: 'border-l-teal-500 hover:border-l-teal-600',
    amber: 'border-l-amber-500 hover:border-l-amber-600',
    violet: 'border-l-violet-500 hover:border-l-violet-600'
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No deadline';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntilDeadline = (dateString) => {
    if (!dateString) return null;
    const deadline = new Date(dateString);
    const today = new Date();
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilDeadline(item.deadline);

  return (
    <Card
      className={`group border-l-4 ${colorClasses[categoryColor]} bg-white hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden`}
    >
      <CardContent className="p-5">
        <div className="flex flex-col gap-3">
          {/* Title */}
          <h3 className="text-lg font-semibold text-slate-800 group-hover:text-teal-700 transition-colors line-clamp-2">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-slate-600 line-clamp-2">
            {item.description}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <Building2 className="h-4 w-4" />
              <span className="truncate max-w-[150px]">{item.source}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(item.deadline)}</span>
            </div>
            {daysLeft !== null && daysLeft > 0 && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  daysLeft <= 7
                    ? 'bg-red-100 text-red-700'
                    : daysLeft <= 30
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {daysLeft} days left
              </span>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <Button
              variant="outline"
              size="sm"
              className="group/btn hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300 transition-colors"
            >
              View More
              <ExternalLink className="h-3.5 w-3.5 ml-2 transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FeedCard;
