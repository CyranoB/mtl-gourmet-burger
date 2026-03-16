import { clsx, ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { NextRequest } from 'next/server'
import config from '@/config'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getBaseUrl(req: NextRequest): string {
  let baseUrl = req.headers.get('origin') || req.headers.get('referer');
  if (!baseUrl || (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://'))) {
    baseUrl = process.env.NEXT_PUBLIC_APP_URL ||
              (config.domainName ? `https://${config.domainName}` : 'https://localhost:3000');
  }
  if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
    baseUrl = `https://${baseUrl}`;
  }
  return baseUrl.replace(/\/$/, '');
}
