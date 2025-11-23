import styles from './Alumni.module.css';
import dbConnect from '@/lib/db';
import AlumniModel from '@/models/Alumni';

async function getAlumni() {
    await dbConnect();
    try {
        const alumni = await AlumniModel.find({}).sort({ createdAt: -1 }).lean();
        return alumni.map(alum => ({
            ...alum,
            _id: alum._id.toString(),
        }));
    } catch (error) {
        console.error("Failed to fetch alumni:", error);
        return [];
    }
}

export default async function Alumni() {
    const alumni = await getAlumni();

    if (alumni.length === 0) {
        return null;
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Our Successful Alumni</h2>
                <div className={styles.grid}>
                    {alumni.map((person) => (
                        <div key={person._id} className={styles.card}>
                            <div className={styles.avatar}>
                                {person.image ? (
                                    <img src={person.image} alt={person.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                                ) : (
                                    person.name.charAt(0)
                                )}
                            </div>
                            <h3 className={styles.name}>{person.name}</h3>
                            <p className={styles.role}>{person.role}</p>
                            <p className={styles.company}>{person.company}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
