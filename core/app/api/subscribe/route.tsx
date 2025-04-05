// File: core/app/api/subscribe/route.tsx

import { NextResponse } from 'next/server';
import { prisma } from '~/lib/prisma'; // Import Prisma client
import { v4 as uuidv4 } from 'uuid'; // For generating unique tokens
import Mailgun from 'mailgun.js'; // For sending email

// Handle POST request to subscribe
export async function POST(req: Request) {
  try {
    // Parse the incoming request body
    const { email } = await req.json();

    // Generate a unique verification token
    const token = uuidv4();

    // Save the email and token to your database
    const newSubscriber = await prisma.subscriber.create({
      data: {
        email,
        token,
        verified: false, // Mark as not verified initially
      },
    });

    // Prepare the Mailgun client to send a confirmation email
    const mailgun = new Mailgun(FormData);
    const mg = mailgun.client({
      username: 'api',
      key: process.env.MAILGUN_API_KEY || 'API_KEY',
    });

    const verificationLink = `${process.env.BASE_URL}/verify?token=${token}`;

    // Send the verification email
    const data = await mg.messages.create(
      // 'sandboxa53e77b0fa3d45fbb4cba371c24a7f95.mailgun.org', // Use your Mailgun sandbox domain
      'rotandruin.com',
      {
        from: 'Rot and Ruin <postmaster@rotandruin.com>',
        to: [email],
        subject: 'Please confirm your email address',
        text: `Please click the link to confirm your email: ${verificationLink}`,
      }
    );

    // Return success response
    return NextResponse.json({ message: 'Subscription successful, please check your email for confirmation.' });
  } catch (error) {
    console.error('Error in subscription process:', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
