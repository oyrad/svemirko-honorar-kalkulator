import connectToDatabase from '@/libs/db';
import Gig from '@/models/Gig';

export const revalidate = 0;

export async function GET() {
  await connectToDatabase();
  const gigs = await Gig.find().lean();

  return Response.json(gigs, { status: 200 });
}
