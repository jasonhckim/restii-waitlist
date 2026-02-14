'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useWaitlistStore } from '@/lib/stores/waitlist-store';
import { AddWaitlistDialog } from '@/components/waitlist/add-waitlist-dialog';
import { sendSMS } from '@/lib/sms';
import { toast } from 'sonner';
import { Plus, Bell, CheckCircle, X, Clock, Users, Loader2 } from 'lucide-react';

export default function WaitlistPage() {
  const { getActiveEntries, confirmEntry, removeEntry, notifyGuest } = useWaitlistStore();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [sendingAlertId, setSendingAlertId] = useState<string | null>(null);

  const activeEntries = getActiveEntries();

  const handleSendAlert = async (entryId: string, guestName: string, guestPhone: string, partySize: number) => {
    setSendingAlertId(entryId);
    try {
      const message = `Hi ${guestName}! Your table for ${partySize} is ready. Please check in with the host within 10 minutes.`;
      const result = await sendSMS(guestPhone, message);

      if (result.success) {
        notifyGuest(entryId);
        toast.success('Alert sent', {
          description: `SMS sent to ${guestName}`,
        });
      } else {
        toast.error('Failed to send alert', {
          description: 'Please try again or contact the guest directly',
        });
      }
    } catch {
      toast.error('Failed to send alert');
    } finally {
      setSendingAlertId(null);
    }
  };

  const handleConfirm = (entryId: string, guestName: string) => {
    confirmEntry(entryId);
    toast.success('Guest confirmed', {
      description: `${guestName} has been confirmed and seated`,
    });
  };

  const handleRemove = (entryId: string, guestName: string) => {
    removeEntry(entryId);
    toast.info('Removed from waitlist', {
      description: `${guestName} has been removed`,
    });
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Waitlist</h1>
          <p className="text-muted-foreground">
            {activeEntries.length} {activeEntries.length === 1 ? 'person' : 'people'} currently waiting
          </p>
        </div>
        <Button className="gap-2" onClick={() => setAddDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Add to Waitlist
        </Button>
      </div>

      {/* Waitlist Queue */}
      <Card>
        <CardHeader>
          <CardTitle>Current Queue</CardTitle>
        </CardHeader>
        <CardContent>
          {activeEntries.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">No guests waiting</p>
              <p className="text-sm">Guests can join via QR code or you can add them manually</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-lg border bg-card p-4 transition-all hover:shadow-sm"
                >
                  {/* Guest Info */}
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{entry.guestName}</h3>
                        {entry.status === 'notified' && (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300 text-xs">
                            Notified
                          </Badge>
                        )}
                        {entry.isRegistered && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300 text-xs">
                            Registered
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {entry.partySize} {entry.partySize === 1 ? 'guest' : 'guests'}
                        </span>
                        <span>{entry.guestPhone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5"
                      disabled={sendingAlertId === entry.id}
                      onClick={() =>
                        handleSendAlert(entry.id, entry.guestName, entry.guestPhone, entry.partySize)
                      }
                    >
                      {sendingAlertId === entry.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Bell className="h-3.5 w-3.5" />
                      )}
                      Send Alert
                    </Button>

                    <Button
                      size="sm"
                      className="gap-1.5 bg-green-600 hover:bg-green-700"
                      onClick={() => handleConfirm(entry.id, entry.guestName)}
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      Confirm
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1.5 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleRemove(entry.id, entry.guestName)}
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <AddWaitlistDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} />
    </div>
  );
}
