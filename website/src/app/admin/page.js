"use client";

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import ConfirmDialog from '@/components/ConfirmDialog';
import styles from './page.module.css';

export default function Admin() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState('courses');

    const [courses, setCourses] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [enrolls, setEnrolls] = useState([]);
    const [alumni, setAlumni] = useState([]);

    // Form states
    const [showCourseForm, setShowCourseForm] = useState(false);
    const [showBlogForm, setShowBlogForm] = useState(false);
    const [showAlumniForm, setShowAlumniForm] = useState(false);
    const [newCourse, setNewCourse] = useState({
        id: '', title: '', description: '', duration: '', level: '', image: '', syllabus: ''
    });
    const [newBlog, setNewBlog] = useState({
        title: '', excerpt: '', date: '', author: '', image: ''
    });
    const [newAlumni, setNewAlumni] = useState({
        name: '', role: '', company: '', image: ''
    });

    // Confirmation dialog state
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => { }
    });

    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated, activeTab]);

    const fetchData = async () => {
        if (activeTab === 'courses') {
            const res = await fetch('/api/courses');
            if (res.ok) setCourses(await res.json());
        } else if (activeTab === 'enrolls') {
            const res = await fetch('/api/enrollments');
            if (res.ok) setEnrolls(await res.json());
        } else if (activeTab === 'blogs') {
            const res = await fetch('/api/blogs');
            if (res.ok) setBlogs(await res.json());
        } else if (activeTab === 'alumni') {
            const res = await fetch('/api/alumni');
            if (res.ok) setAlumni(await res.json());
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin') {
            setIsAuthenticated(true);
        } else {
            toast.error('Invalid credentials (use admin/admin)');
        }
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        const syllabusArray = newCourse.syllabus.split(',').map(s => s.trim());
        const courseData = { ...newCourse, syllabus: syllabusArray };

        const res = await fetch('/api/courses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(courseData)
        });

        if (res.ok) {
            toast.success('Course added successfully');
            setShowCourseForm(false);
            setNewCourse({ id: '', title: '', description: '', duration: '', level: '', image: '', syllabus: '' });
            fetchData();
        } else {
            toast.error('Failed to add course');
        }
    };

    const handleDeleteCourse = (id) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Delete Course',
            message: 'Are you sure you want to delete this course? This action cannot be undone.',
            onConfirm: async () => {
                setConfirmDialog({ ...confirmDialog, isOpen: false });
                const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    toast.success('Course deleted');
                    fetchData();
                } else {
                    toast.error('Failed to delete course');
                }
            }
        });
    };

    const handleAddBlog = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/blogs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBlog)
        });

        if (res.ok) {
            toast.success('Blog added successfully');
            setShowBlogForm(false);
            setNewBlog({ title: '', excerpt: '', date: '', author: '', image: '' });
            fetchData();
        } else {
            toast.error('Failed to add blog');
        }
    };

    const handleDeleteBlog = (id) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Delete Blog',
            message: 'Are you sure you want to delete this blog? This action cannot be undone.',
            onConfirm: async () => {
                setConfirmDialog({ ...confirmDialog, isOpen: false });
                const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    toast.success('Blog deleted');
                    fetchData();
                } else {
                    toast.error('Failed to delete blog');
                }
            }
        });
    };

    const handleAddAlumni = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/alumni', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newAlumni)
        });

        if (res.ok) {
            toast.success('Alumni added successfully');
            setShowAlumniForm(false);
            setNewAlumni({ name: '', role: '', company: '', image: '' });
            fetchData();
        } else {
            toast.error('Failed to add alumni');
        }
    };

    const handleDeleteAlumni = (id) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Delete Alumni',
            message: 'Are you sure you want to delete this alumni? This action cannot be undone.',
            onConfirm: async () => {
                setConfirmDialog({ ...confirmDialog, isOpen: false });
                const res = await fetch(`/api/alumni/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    toast.success('Alumni deleted');
                    fetchData();
                } else {
                    toast.error('Failed to delete alumni');
                }
            }
        });
    };

    if (!isAuthenticated) {
        return (
            <div className={styles.loginContainer}>
                <form className={styles.loginForm} onSubmit={handleLogin}>
                    <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Admin Login</h1>
                    <input
                        type="text"
                        placeholder="Username"
                        className={styles.input}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className={styles.input}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className={styles.btn}>Login</button>
                </form>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTitle}>Admin Panel</div>
                <button
                    className={`${styles.navBtn} ${activeTab === 'courses' ? styles.active : ''}`}
                    onClick={() => setActiveTab('courses')}
                >
                    Manage Courses
                </button>
                <button
                    className={`${styles.navBtn} ${activeTab === 'enrolls' ? styles.active : ''}`}
                    onClick={() => setActiveTab('enrolls')}
                >
                    Manage Enrolls
                </button>
                <button
                    className={`${styles.navBtn} ${activeTab === 'blogs' ? styles.active : ''}`}
                    onClick={() => setActiveTab('blogs')}
                >
                    Manage Blogs
                </button>
                <button
                    className={`${styles.navBtn} ${activeTab === 'alumni' ? styles.active : ''}`}
                    onClick={() => setActiveTab('alumni')}
                >
                    Manage Alumni
                </button>
                <button
                    className={styles.navBtn}
                    onClick={() => setIsAuthenticated(false)}
                    style={{ marginTop: 'auto', color: '#ef4444' }}
                >
                    Logout
                </button>
            </aside>

            <main className={styles.main}>
                {activeTab === 'courses' && (
                    <div>
                        <div className={styles.header}>
                            <h2 className={styles.title}>Courses</h2>
                            <button className={styles.btn} onClick={() => setShowCourseForm(!showCourseForm)}>
                                {showCourseForm ? 'Cancel' : 'Add New Course'}
                            </button>
                        </div>

                        {showCourseForm && (
                            <form className={styles.form} onSubmit={handleAddCourse}>
                                <input className={styles.input} placeholder="ID (e.g., web-dev)" value={newCourse.id} onChange={e => setNewCourse({ ...newCourse, id: e.target.value })} required />
                                <input className={styles.input} placeholder="Title" value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} required />
                                <textarea className={styles.input} placeholder="Description" value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} required />
                                <input className={styles.input} placeholder="Duration" value={newCourse.duration} onChange={e => setNewCourse({ ...newCourse, duration: e.target.value })} required />
                                <input className={styles.input} placeholder="Level" value={newCourse.level} onChange={e => setNewCourse({ ...newCourse, level: e.target.value })} required />
                                <input className={styles.input} placeholder="Image URL" value={newCourse.image} onChange={e => setNewCourse({ ...newCourse, image: e.target.value })} required />
                                <textarea className={styles.input} placeholder="Syllabus (comma separated)" value={newCourse.syllabus} onChange={e => setNewCourse({ ...newCourse, syllabus: e.target.value })} required />
                                <button type="submit" className={styles.btn}>Save Course</button>
                            </form>
                        )}

                        <div className={styles.card}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th className={styles.th}>Title</th>
                                        <th className={styles.th}>Level</th>
                                        <th className={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.map(course => (
                                        <tr key={course._id}>
                                            <td className={styles.td}>{course.title}</td>
                                            <td className={styles.td}>{course.level}</td>
                                            <td className={styles.td}>
                                                <button className={styles.actionBtn} style={{ color: '#ef4444' }} onClick={() => handleDeleteCourse(course.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'enrolls' && (
                    <div>
                        <div className={styles.header}>
                            <h2 className={styles.title}>Enrollments</h2>
                        </div>
                        <div className={styles.card}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th className={styles.th}>Name</th>
                                        <th className={styles.th}>Email</th>
                                        <th className={styles.th}>Course</th>
                                        <th className={styles.th}>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {enrolls.map(enroll => (
                                        <tr key={enroll._id}>
                                            <td className={styles.td}>{enroll.name}</td>
                                            <td className={styles.td}>{enroll.email}</td>
                                            <td className={styles.td}>{enroll.course}</td>
                                            <td className={styles.td}>{new Date(enroll.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'blogs' && (
                    <div>
                        <div className={styles.header}>
                            <h2 className={styles.title}>Blogs</h2>
                            <button className={styles.btn} onClick={() => setShowBlogForm(!showBlogForm)}>
                                {showBlogForm ? 'Cancel' : 'Write New Blog'}
                            </button>
                        </div>

                        {showBlogForm && (
                            <form className={styles.form} onSubmit={handleAddBlog}>
                                <input className={styles.input} placeholder="Title" value={newBlog.title} onChange={e => setNewBlog({ ...newBlog, title: e.target.value })} required />
                                <textarea className={styles.input} placeholder="Excerpt" value={newBlog.excerpt} onChange={e => setNewBlog({ ...newBlog, excerpt: e.target.value })} required />
                                <input className={styles.input} placeholder="Date" value={newBlog.date} onChange={e => setNewBlog({ ...newBlog, date: e.target.value })} required />
                                <input className={styles.input} placeholder="Author" value={newBlog.author} onChange={e => setNewBlog({ ...newBlog, author: e.target.value })} required />
                                <input className={styles.input} placeholder="Image URL" value={newBlog.image} onChange={e => setNewBlog({ ...newBlog, image: e.target.value })} required />
                                <button type="submit" className={styles.btn}>Publish Blog</button>
                            </form>
                        )}

                        <div className={styles.card}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th className={styles.th}>Title</th>
                                        <th className={styles.th}>Author</th>
                                        <th className={styles.th}>Date</th>
                                        <th className={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {blogs.map(blog => (
                                        <tr key={blog._id}>
                                            <td className={styles.td}>{blog.title}</td>
                                            <td className={styles.td}>{blog.author}</td>
                                            <td className={styles.td}>{blog.date}</td>
                                            <td className={styles.td}>
                                                <button className={styles.actionBtn} style={{ color: '#ef4444' }} onClick={() => handleDeleteBlog(blog._id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'alumni' && (
                    <div>
                        <div className={styles.header}>
                            <h2 className={styles.title}>Success Alumni</h2>
                            <button className={styles.btn} onClick={() => setShowAlumniForm(!showAlumniForm)}>
                                {showAlumniForm ? 'Cancel' : 'Add New Alumni'}
                            </button>
                        </div>

                        {showAlumniForm && (
                            <form className={styles.form} onSubmit={handleAddAlumni}>
                                <input className={styles.input} placeholder="Name" value={newAlumni.name} onChange={e => setNewAlumni({ ...newAlumni, name: e.target.value })} required />
                                <input className={styles.input} placeholder="Role" value={newAlumni.role} onChange={e => setNewAlumni({ ...newAlumni, role: e.target.value })} required />
                                <input className={styles.input} placeholder="Company" value={newAlumni.company} onChange={e => setNewAlumni({ ...newAlumni, company: e.target.value })} required />
                                <input className={styles.input} placeholder="Image URL (Optional)" value={newAlumni.image} onChange={e => setNewAlumni({ ...newAlumni, image: e.target.value })} />
                                <button type="submit" className={styles.btn}>Save Alumni</button>
                            </form>
                        )}

                        <div className={styles.card}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th className={styles.th}>Name</th>
                                        <th className={styles.th}>Role</th>
                                        <th className={styles.th}>Company</th>
                                        <th className={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {alumni.map(alum => (
                                        <tr key={alum._id}>
                                            <td className={styles.td}>{alum.name}</td>
                                            <td className={styles.td}>{alum.role}</td>
                                            <td className={styles.td}>{alum.company}</td>
                                            <td className={styles.td}>
                                                <button className={styles.actionBtn} style={{ color: '#ef4444' }} onClick={() => handleDeleteAlumni(alum._id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>

            <ConfirmDialog
                isOpen={confirmDialog.isOpen}
                title={confirmDialog.title}
                message={confirmDialog.message}
                onConfirm={confirmDialog.onConfirm}
                onCancel={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
            />
        </div>
    );
}
