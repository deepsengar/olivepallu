import { NextRequest, NextResponse } from 'next/server';
import { getCloudinarySignature } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  const { folder, public_id } = await req.json();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, public_id, timestamp };
  const signature = getCloudinarySignature(params);
  return NextResponse.json({ signature, timestamp, folder, public_id });
}
