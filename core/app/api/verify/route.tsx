import { NextResponse } from 'next/server';
import { prisma } from '~/lib/prisma';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get('token');

  if (!token) {
    return NextResponse.json({ error: 'Token is required' }, { status: 400 });
  }

  const subscribers = await prisma.subscriber.findMany({
    where: { token },
    take: 1, // Fetch only the first match if multiple records exist
  });
  
  const subscriber = subscribers[0]; // Get the first subscriber

  if (!subscriber) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 404 });
  }

  await prisma.subscriber.update({
    where: { id: subscriber.id },
    data: { verified: true },
  });

  return NextResponse.json({ message: 'Email verified successfully!' }, { status: 200 });
}
