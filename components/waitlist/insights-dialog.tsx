'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useWaitlistStore } from '@/lib/stores/waitlist-store';
import { Users, CheckCircle, XCircle, UserMinus } from 'lucide-react';

interface InsightsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function StatRow({
  icon,
  label,
  value7d,
  value30d,
  colorClass,
}: {
  icon: React.ReactNode;
  label: string;
  value7d: number;
  value30d: number;
  colorClass?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-md hover:bg-muted/50">
      <div className="flex items-center gap-2 min-w-[140px]">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className={`text-right min-w-[60px] text-lg font-bold ${colorClass || ''}`}>
        {value7d}
      </div>
      <div className={`text-right min-w-[60px] text-lg font-bold ${colorClass || ''}`}>
        {value30d}
      </div>
    </div>
  );
}

export function InsightsDialog({ open, onOpenChange }: InsightsDialogProps) {
  const { getInsights } = useWaitlistStore();

  const insights7d = getInsights(7);
  const insights30d = getInsights(30);

  const noShows7d = Math.max(0, insights7d.joined - insights7d.confirmed - insights7d.removed);
  const noShows30d = Math.max(0, insights30d.joined - insights30d.confirmed - insights30d.removed);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Insights Report</DialogTitle>
          <DialogDescription>
            Waitlist activity and customer behavior
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] overflow-y-auto">
          {/* Column headers */}
          <div className="flex items-center gap-3 px-3 pb-2 border-b">
            <div className="min-w-[140px]" />
            <div className="text-right min-w-[60px] text-xs font-semibold text-muted-foreground uppercase">
              7 days
            </div>
            <div className="text-right min-w-[60px] text-xs font-semibold text-muted-foreground uppercase">
              30 days
            </div>
          </div>

          <div className="divide-y">
            <StatRow
              icon={<Users className="h-4 w-4 text-muted-foreground" />}
              label="Joined"
              value7d={insights7d.joined}
              value30d={insights30d.joined}
            />
            <StatRow
              icon={<CheckCircle className="h-4 w-4 text-green-600" />}
              label="Confirmed"
              value7d={insights7d.confirmed}
              value30d={insights30d.confirmed}
              colorClass="text-green-600"
            />
            <StatRow
              icon={<XCircle className="h-4 w-4 text-red-600" />}
              label="Removed"
              value7d={insights7d.removed}
              value30d={insights30d.removed}
              colorClass="text-red-600"
            />
            <StatRow
              icon={<UserMinus className="h-4 w-4 text-amber-600" />}
              label="Didn&apos;t Show"
              value7d={noShows7d}
              value30d={noShows30d}
              colorClass="text-amber-600"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
