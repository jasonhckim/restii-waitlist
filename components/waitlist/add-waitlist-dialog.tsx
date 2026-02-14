'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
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
import { toast } from 'sonner';

interface AddWaitlistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddWaitlistDialog({ open, onOpenChange }: AddWaitlistDialogProps) {
  const { addEntry } = useWaitlistStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partySize, setPartySize] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) return;

    addEntry({
      guestName: name.trim(),
      guestPhone: phone.trim(),
      partySize: parseInt(partySize),
    });

    toast.success('Added to waitlist', {
      description: `${name.trim()} (party of ${partySize}) has been added`,
    });

    // Reset form
    setName('');
    setPhone('');
    setPartySize('2');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Add to Waitlist</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="waitlist-name">Name *</Label>
            <Input
              id="waitlist-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Guest name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waitlist-phone">Phone Number *</Label>
            <Input
              id="waitlist-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (714) 555-1234"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waitlist-party">Number of Guests</Label>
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

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim() || !phone.trim()}>
              Add to Waitlist
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
