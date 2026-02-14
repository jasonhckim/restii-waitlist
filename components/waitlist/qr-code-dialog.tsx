'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, Copy, Check, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

const STORAGE_KEY = 'restii:qr-join-url';

interface QRCodeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QRCodeDialog({ open, onOpenChange }: QRCodeDialogProps) {
  const [joinUrl, setJoinUrl] = useState('');
  const [autoUrl, setAutoUrl] = useState('');
  const [copied, setCopied] = useState(false);

  // On dialog open: auto-detect the best URL
  useEffect(() => {
    if (!open || typeof window === 'undefined') return;

    // Check if user previously saved a custom URL
    const savedUrl = localStorage.getItem(STORAGE_KEY);
    if (savedUrl) {
      setJoinUrl(savedUrl);
    }

    const hostname = window.location.hostname;
    const port = window.location.port;
    const protocol = window.location.protocol;

    // If already on a real IP or domain, use it directly
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      const url = `${protocol}//${hostname}${port ? ':' + port : ''}/join`;
      setAutoUrl(url);
      if (!savedUrl) setJoinUrl(url);
      return;
    }

    // On localhost: fetch the server's LAN IP
    fetch('/api/network-ip')
      .then((res) => res.json())
      .then((data: { ip: string }) => {
        if (data.ip) {
          const url = `${protocol}//${data.ip}${port ? ':' + port : ''}/join`;
          setAutoUrl(url);
          if (!savedUrl) setJoinUrl(url);
        } else {
          // Fallback: use localhost if no LAN IP found
          const url = `${protocol}//${hostname}${port ? ':' + port : ''}/join`;
          setAutoUrl(url);
          if (!savedUrl) setJoinUrl(url);
        }
      })
      .catch(() => {
        const url = `${protocol}//${hostname}${port ? ':' + port : ''}/join`;
        setAutoUrl(url);
        if (!savedUrl) setJoinUrl(url);
      });
  }, [open]);

  // Persist URL changes to localStorage
  const handleUrlChange = (value: string) => {
    setJoinUrl(value);
    if (value.trim()) {
      localStorage.setItem(STORAGE_KEY, value.trim());
    }
  };

  // Reset to auto-detected URL
  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setJoinUrl(autoUrl);
    toast.success('URL reset to auto-detected address');
  };

  const handlePrint = useCallback(() => {
    const svgEl = document.getElementById('waitlist-qr-svg');
    if (!svgEl) {
      toast.error('QR code not ready yet');
      return;
    }
    const svgMarkup = svgEl.outerHTML;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Pop-up blocked. Please allow pop-ups to print.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Waitlist QR Code</title>
          <style>
            body {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: white;
            }
            .container {
              text-align: center;
              padding: 40px;
            }
            h1 {
              font-size: 28px;
              margin-bottom: 8px;
              color: #111;
            }
            p {
              font-size: 16px;
              color: #666;
              margin-bottom: 32px;
            }
            .qr-container {
              display: inline-block;
              padding: 24px;
              border: 2px solid #e5e7eb;
              border-radius: 16px;
              margin-bottom: 24px;
            }
            .url {
              font-size: 14px;
              color: #999;
              word-break: break-all;
            }
            .footer {
              margin-top: 32px;
              font-size: 13px;
              color: #999;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>Join Our Waitlist</h1>
            <p>Scan the QR code to add yourself to the waitlist</p>
            <div class="qr-container">${svgMarkup}</div>
            <div class="url">${joinUrl}</div>
            <div class="footer">Powered by RESTII</div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  }, [joinUrl]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(joinUrl);
      setCopied(true);
      toast.success('URL copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy URL');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Waitlist QR Code</DialogTitle>
          <DialogDescription>
            Print this QR code so customers can scan it to join your waitlist
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center space-y-6 py-4">
          {/* QR Code */}
          <div className="rounded-2xl border-2 border-border p-6 bg-white">
            {joinUrl ? (
              <QRCodeSVG
                id="waitlist-qr-svg"
                value={joinUrl}
                size={220}
                level="H"
                includeMargin={false}
              />
            ) : (
              <div className="w-[220px] h-[220px] flex items-center justify-center text-muted-foreground text-sm">
                Detecting network address...
              </div>
            )}
          </div>

          {/* Editable URL */}
          <div className="w-full space-y-2">
            <Label htmlFor="qr-url" className="text-sm text-muted-foreground">
              Join URL (editable)
            </Label>
            <div className="flex gap-2">
              <Input
                id="qr-url"
                value={joinUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://yourdomain.com/join"
                className="font-mono text-sm"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleReset}
                title="Reset to auto-detected URL"
                className="shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Auto-detected from your network. Edit to use a custom domain.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={handleCopyUrl}
              disabled={!joinUrl}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy URL'}
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={handlePrint}
              disabled={!joinUrl}
            >
              <Printer className="h-4 w-4" />
              Print QR Code
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
