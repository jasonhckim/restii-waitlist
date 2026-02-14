'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { QrCode, BarChart3 } from 'lucide-react';
import { QRCodeDialog } from '@/components/waitlist/qr-code-dialog';
import { InsightsDialog } from '@/components/waitlist/insights-dialog';

export function Header() {
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [insightsDialogOpen, setInsightsDialogOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:px-6">
        {/* Left side - Title */}
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">Waitlist Management</h2>
        </div>

        {/* Right side - QR Code & Insights */}
        <div className="flex items-center gap-2 md:gap-3">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setQrDialogOpen(true)}
          >
            <QrCode className="h-4 w-4" />
            <span className="hidden sm:inline">QR Code</span>
          </Button>

          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setInsightsDialogOpen(true)}
          >
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Insights Report</span>
          </Button>
        </div>
      </header>

      {/* Dialogs */}
      <QRCodeDialog open={qrDialogOpen} onOpenChange={setQrDialogOpen} />
      <InsightsDialog open={insightsDialogOpen} onOpenChange={setInsightsDialogOpen} />
    </>
  );
}
