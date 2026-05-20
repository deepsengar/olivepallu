import { connectDB } from '@/lib/db';
import Product from '@/models/Product';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  // Filtering logic here (fabric, occasion, color, price, sort, pagination)
  const query: any = {};
  if (searchParams.get('fabric')) query.fabric = searchParams.get('fabric');
  if (searchParams.get('occasion')) query.occasion = searchParams.get('occasion');
  // ...add more filters as needed
  const products = await Product.find(query).lean().limit(20);
  return NextResponse.json(products);
}
