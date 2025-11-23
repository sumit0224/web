import Link from 'next/link';
import styles from './PopularCourses.module.css';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';

async function getPopularCourses() {
    await dbConnect();
    try {
        // Fetch 12 courses to display as popular
        const courses = await Course.find({}).limit(12).lean();
        return courses.map(course => ({
            ...course,
            _id: course._id.toString(),
        }));
    } catch (error) {
        console.error("Failed to fetch popular courses:", error);
        return [];
    }
}

export default async function PopularCourses() {
    const courses = await getPopularCourses();

    if (courses.length === 0) {
        return null; // Don't show section if no courses
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Popular Courses</h2>
                <div className={styles.grid}>
                    {courses.map((course) => (
                        <Link key={course._id} href={`/courses/${course.id}`} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img
                                    src={course.image || 'https://via.placeholder.com/300x200?text=Course+Image'}
                                    alt={course.title}
                                    className={styles.courseImage}
                                />
                            </div>
                            <div className={styles.cardContent}>
                                <h3>{course.title}</h3>
                                <p className={styles.level}>{course.level}</p>
                                <p className={styles.duration}>{course.duration}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
