import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';

export async function DELETE(request, { params }) {
    await dbConnect();
    const { id } = params;
    try {
        const deletedCourse = await Course.findOneAndDelete({ id: id });
        if (!deletedCourse) {
            return NextResponse.json({ error: 'Course not found' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Course deleted' });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
