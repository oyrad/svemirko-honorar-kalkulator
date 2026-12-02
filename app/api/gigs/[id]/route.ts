import connectToDatabase from '@/libs/db';
import { NextRequest } from 'next/server';
import Gig from '@/models/Gig';

export async function GET(request: NextRequest, context: any) {
  await connectToDatabase();
  const { id } = context.params;
  const gig = await Gig.findById(id).lean();

  return Response.json(gig, { status: 200 });
}
