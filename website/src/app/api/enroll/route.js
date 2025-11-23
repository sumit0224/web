
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/db';
import Enrollment from '@/models/Enrollment';

export async function POST(request) {
    await dbConnect();
    try {
        const body = await request.json();
        const { name, email, phone, course, message } = body;

        // Save to Database
        await Enrollment.create({ name, email, phone, course, message });

        // Create a transporter
        // NOTE: You need to provide valid credentials in .env.local
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Email to Admin
        const adminMailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Sending to self/admin
            subject: `New Enrollment Request: ${name} `,
            text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Course: ${course}
Message: ${message}
`,
            html: `
        <h3>New Enrollment Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Course:</strong> ${course}</p>
        <p><strong>Message:</strong> ${message}</p>
`,
        };

        // Email to User
        const userMailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Enrollment Received - EduPrime',
            text: `Hi ${name},\n\nThank you for enrolling in our ${course} course. We have received your request and will get back to you shortly.\n\nBest Regards,\nEduPrime Team`,
            html: `
        <h3>Thank you for enrolling!</h3>
        <p>Hi ${name},</p>
        <p>We have received your request for the <strong>${course}</strong> course.</p>
        <p>Our team will review your application and contact you shortly.</p>
        <br>
        <p>Best Regards,</p>
        <p>EduPrime Team</p>
      `,
        };

        // Send emails
        await transporter.sendMail(adminMailOptions);
        await transporter.sendMail(userMailOptions);

        return NextResponse.json({ message: 'Enrollment successful' }, { status: 200 });
    } catch (error) {
        console.error('Email error:', error);
        return NextResponse.json({ message: 'Failed to send email', error: error.message }, { status: 500 });
    }
}
