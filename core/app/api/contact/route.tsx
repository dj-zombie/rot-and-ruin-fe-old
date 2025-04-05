// File: core/app/api/contact/route.tsx

import { NextResponse } from 'next/server';
import Mailgun from 'mailgun.js';
import { prisma } from '~/lib/prisma'; // Only if needed for newsletter
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
  try {
    const { name, email, subject, message, subscribe } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const mailgun = new Mailgun(FormData);
    const mg = mailgun.client({
      username: 'api',
      key: process.env.MAILGUN_API_KEY || 'API_KEY',
    });

    // Send the contact email
    const mailData = {
      from: `${name} <${email}>`,
      to: 'kristoole@gmail.com',
      subject: `Contact Form: ${subject}`,
      text: `
You’ve got a new message from rotandruin.com contact form:

Name: ${name}
Email: ${email}
Subject: ${subject}
Message:
${message}
      `,
    };

    await mg.messages.create('rotandruin.com', mailData);

    // If they checked "Subscribe to newsletter", trigger that logic
    if (subscribe) {
      const existing = await prisma.subscriber.findUnique({ where: { email } });

      if (!existing) {
        const token = uuidv4();
        await prisma.subscriber.create({
          data: {
            email,
            token,
            verified: false,
          },
        });

        const verificationLink = `${process.env.BASE_URL}/verify?token=${token}`;
        await mg.messages.create('rotandruin.com', {
          from: 'Rot and Ruin <postmaster@rotandruin.com>',
          to: [email],
          subject: 'Please confirm your email address',
          text: `Please click the link to confirm your email: ${verificationLink}`,
        });
      }
    }

    return NextResponse.json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Mailgun error:', error);
    return NextResponse.json({ message: 'Error sending email' }, { status: 500 });
  }
}
