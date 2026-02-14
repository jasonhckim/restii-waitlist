'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useWaitlistStore } from '@/lib/stores/waitlist-store';
import { Clock, Users, CheckCircle, UserX, ExternalLink } from 'lucide-react';

type Mode = 'choose' | 'form' | 'status';

export default function JoinPage() {
  const { addEntry, removeEntry, getPosition, getEntry } = useWaitlistStore();

  const [mode, setMode] = useState<Mode>('choose');
  const [isRegistered, setIsRegistered] = useState(false);
  const [entryId, setEntryId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partySize, setPartySize] = useState('2');

  const entry = entryId ? getEntry(entryId) : null;
  const position = entryId ? getPosition(entryId) : 0;

  const handleChoose = (registered: boolean) => {
    setIsRegistered(registered);
    setMode('form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const newEntry = addEntry({
      guestName: name.trim(),
      guestPhone: phone.trim(),
      partySize: parseInt(partySize),
      isRegistered,
    });

    setEntryId(newEntry.id);
    setMode('status');
  };

  const handleRemoveFromWaitlist = () => {
    if (entryId) {
      removeEntry(entryId);
      setEntryId(null);
      setMode('choose');
      setName('');
      setPhone('');
      setPartySize('2');
      setIsRegistered(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-background to-muted/30">
      <div className="w-full max-w-md space-y-6">
        {/* Branding */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
              R
            </div>
            <span className="text-2xl font-bold">RESTII</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Join the Waitlist</h1>
          <p className="text-muted-foreground">
            Add yourself to the queue and we&apos;ll text you when your table is ready
          </p>
        </div>

        {/* Choose: Register or Guest */}
        {mode === 'choose' && (
          <Card>
            <CardContent className="space-y-4 pt-6">
              <Button
                className="w-full h-14 text-base gap-2"
                onClick={() => handleChoose(true)}
              >
                <CheckCircle className="h-5 w-5" />
                Register &amp; Join
              </Button>
              <p className="text-xs text-center text-muted-foreground px-4">
                Register to receive special promotions from all restaurants partnered with{' '}
                <a
                  href="https://restii.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline inline-flex items-center gap-0.5"
                >
                  RESTII
                  <ExternalLink className="h-3 w-3" />
                </a>
              </p>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">or</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full h-14 text-base gap-2"
                onClick={() => handleChoose(false)}
              >
                <Users className="h-5 w-5" />
                Continue as Guest
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Join Form */}
        {mode === 'form' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {isRegistered ? 'Register & Join Waitlist' : 'Join Waitlist as Guest'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="join-name">Your Name *</Label>
                  <Input
                    id="join-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="join-phone">Phone Number *</Label>
                  <Input
                    id="join-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (714) 555-1234"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="join-party">Number of Guests</Label>
                  <Select value={partySize} onValueChange={setPartySize}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((size) => (
                        <SelectItem key={size} value={String(size)}>
                          {size} {size === 1 ? 'guest' : 'guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {isRegistered && (
                  <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800">
                    By registering, you&apos;ll receive special promotions from restaurants partnered with{' '}
                    <a
                      href="https://restii.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:no-underline inline-flex items-center gap-0.5"
                    >
                      RESTII
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setMode('choose')}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={!name.trim() || !phone.trim()}
                  >
                    Join Waitlist
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Status View */}
        {mode === 'status' && entry && (
          <Card>
            <CardContent className="space-y-6 pt-6">
              {/* Success Icon */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">You&apos;re on the waitlist!</h2>
                  <p className="text-muted-foreground mt-1">
                    We&apos;ll send you a text when your table is ready
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Name</span>
                  <span className="font-medium">{entry.guestName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Party Size</span>
                  <span className="font-medium flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {entry.partySize} {entry.partySize === 1 ? 'guest' : 'guests'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Position in Queue</span>
                  <span className="font-bold text-lg flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    #{position > 0 ? position : '--'}
                  </span>
                </div>
              </div>

              {/* Remove Button */}
              <Button
                variant="outline"
                className="w-full gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                onClick={handleRemoveFromWaitlist}
              >
                <UserX className="h-4 w-4" />
                Remove from Waitlist
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Status: Removed */}
        {mode === 'status' && !entry && (
          <Card>
            <CardContent className="space-y-6 pt-6">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <UserX className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Removed from Waitlist</h2>
                  <p className="text-muted-foreground mt-1">
                    You&apos;ve been removed from the waitlist
                  </p>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() => {
                  setMode('choose');
                  setName('');
                  setPhone('');
                  setPartySize('2');
                  setIsRegistered(false);
                }}
              >
                Join Again
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Footer branding */}
        <p className="text-center text-xs text-muted-foreground">
          Powered by{' '}
          <a
            href="https://restii.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            restii.com
          </a>
        </p>
      </div>
    </div>
  );
}
