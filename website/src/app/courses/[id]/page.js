import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';

async function getCourse(id) {
    await dbConnect();
    const course = await Course.findOne({ id: id }).lean();
    if (!course) return null;
    return {
        ...course,
        _id: course._id.toString(),
        createdAt: course.createdAt?.toISOString(),
        updatedAt: course.updatedAt?.toISOString()
    };
}

export async function generateStaticParams() {
    await dbConnect();
    const courses = await Course.find({}, { id: 1 }).lean();
    return courses.map((course) => ({
        id: course.id,
    }));
}

export default async function CourseDetails({ params }) {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
        notFound();
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>{course.title}</h1>
                <p className={styles.description}>{course.description}</p>
                <div className={styles.meta}>
                    <span>Duration: {course.duration}</span>
                    <span>Level: {course.level}</span>
                </div>
                <Link href="/enroll" className={styles.enrollBtn}>
                    Enroll Now
                </Link>
            </div>

            <img src={course.image} alt={course.title} className={styles.image} />

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Course Syllabus</h2>
                <ul className={styles.syllabusList}>
                    {course.syllabus.map((topic, index) => (
                        <li key={index} className={styles.syllabusItem}>
                            {topic}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
