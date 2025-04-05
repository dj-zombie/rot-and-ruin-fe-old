// File: core/app/api/custom-request/route.tsx

import { NextResponse } from 'next/server';
import Mailgun from 'mailgun.js';
import { prisma } from '~/lib/prisma'; // Only if needed for newsletter
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
  try {
    const { 
        name,
        email,
        designType,
        description,
        budget,
        timeline,
        reference
    } = await req.json();

    if (!name || !email || !designType || !description) {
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
      subject: `Custom Design Request`,
      text: `
You\'ve got a new message from rotandruin.com contact form:

Name: ${name}
Email: ${email}
Design Type: ${designType}
Description: ${description}
Budget: ${budget}
Timeline: ${timeline}
Reference: ${reference}
      `,
    };

    await mg.messages.create('rotandruin.com', mailData);

    return NextResponse.json({ message: 'Message sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Mailgun error:', error);
    return NextResponse.json({ message: 'Error sending email' }, { status: 500 });
  }
}
