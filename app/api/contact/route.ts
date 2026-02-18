import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const formData = await req.formData();

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 1️⃣ Mail to YOU
  await transporter.sendMail({
    from: `"Website Contact" <${process.env.EMAIL_USER}>`,
    to: 'restartcreatively@gmail.com',
    subject: `New contact from ${name}`,
    text: `
Name: ${name}
Email: ${email}

Message:
${message}
    `,
  });

  // 2️⃣ Auto-reply to USER
  await transporter.sendMail({
    from: `"Restart Creatively" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Thanks for reaching out',
    text: `
Hi ${name},

Thanks for contacting me.
I’ve received your message and will get back to you shortly.

— Restart Creatively
    `,
  });

  return NextResponse.json({ success: true });
}
