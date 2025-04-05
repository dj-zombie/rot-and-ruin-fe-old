// File: core/app/api/contact/route.tsx

import { NextResponse } from 'next/server';
import Mailgun from 'mailgun.js';

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const mailgun = new Mailgun(FormData);
    const mg = mailgun.client({
      username: 'api',
      key: process.env.MAILGUN_API_KEY || 'API_KEY',
    });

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

    return NextResponse.json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Mailgun error:', error);
    return NextResponse.json({ message: 'Error sending email' }, { status: 500 });
  }
}

