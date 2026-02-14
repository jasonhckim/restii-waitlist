import { NextResponse } from 'next/server';
import os from 'os';

export function GET() {
  const interfaces = os.networkInterfaces();
  let lanIp = '';

  for (const name of Object.keys(interfaces)) {
    const addrs = interfaces[name];
    if (!addrs) continue;
    for (const addr of addrs) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (addr.family === 'IPv4' && !addr.internal) {
        lanIp = addr.address;
        break;
      }
    }
    if (lanIp) break;
  }

  return NextResponse.json({ ip: lanIp });
}
