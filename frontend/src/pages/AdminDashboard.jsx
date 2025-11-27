import { useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import { adminAPI } from '../services/api';

function AdminDashboard() {
    const [alert, setAlert] = useState(null);
    const [loading, setLoading] = useState({ student: false, professor: false, course: false });

    const handleStudentSubmit = async (e) => {
        e.preventDefault();
        setLoading({ ...loading, student: true });

        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            rollNumber: formData.get('rollNumber'),
        };

        try {
            await adminAPI.createStudent(data);
            setAlert({ type: 'success', message: 'Student created successfully!' });
            e.target.reset();
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to create student.' });
        } finally {
            setLoading({ ...loading, student: false });
        }
    };

    const handleProfessorSubmit = async (e) => {
        e.preventDefault();
        setLoading({ ...loading, professor: true });

        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
        };

        try {
            await adminAPI.createProfessor(data);
            setAlert({ type: 'success', message: 'Professor created successfully!' });
            e.target.reset();
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to create professor.' });
        } finally {
            setLoading({ ...loading, professor: false });
        }
    };

    const handleCourseSubmit = async (e) => {
        e.preventDefault();
        setLoading({ ...loading, course: true });

        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            description: formData.get('description'),
            credits: parseInt(formData.get('credits')),
            capacity: parseInt(formData.get('capacity')),
        };

        try {
            await adminAPI.createCourse(data);
            setAlert({ type: 'success', message: 'Course created successfully!' });
            e.target.reset();
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to create course.' });
        } finally {
            setLoading({ ...loading, course: false });
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <nav className="navbar" style={{ background: 'linear-gradient(135deg, var(--gray-800) 0%, var(--gray-900) 100%)' }}>
                <div className="container">
                    <div className="navbar-content">
                        <div className="navbar-brand">Academic ERP - Admin</div>
                        <div className="navbar-nav">
                            <Link to="/" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
                <h2 style={{ marginBottom: '2rem' }}>Admin Dashboard</h2>

                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        onClose={() => setAlert(null)}
                    />
                )}

                <div className="grid grid-cols-3">
                    {/* Create Student */}
                    <div className="card">
                        <div className="card-header" style={{
                            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                            color: 'white',
                            margin: '-1.5rem -1.5rem 1.5rem -1.5rem',
                            padding: '1rem 1.5rem',
                            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
                        }}>
                            Create Student
                        </div>
                        <form onSubmit={handleStudentSubmit}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    required
                                    placeholder="Enter student name"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    required
                                    placeholder="student@example.com"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Roll Number</label>
                                <input
                                    type="text"
                                    name="rollNumber"
                                    className="form-input"
                                    required
                                    placeholder="Enter roll number"
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                                disabled={loading.student}
                            >
                                {loading.student ? 'Creating...' : 'Create Student'}
                            </button>
                        </form>
                    </div>

                    {/* Create Professor */}
                    <div className="card">
                        <div className="card-header" style={{
                            background: 'linear-gradient(135deg, var(--success) 0%, #059669 100%)',
                            color: 'white',
                            margin: '-1.5rem -1.5rem 1.5rem -1.5rem',
                            padding: '1rem 1.5rem',
                            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
                        }}>
                            Create Professor
                        </div>
                        <form onSubmit={handleProfessorSubmit}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    required
                                    placeholder="Enter professor name"
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-success w-full"
                                disabled={loading.professor}
                            >
                                {loading.professor ? 'Creating...' : 'Create Professor'}
                            </button>
                        </form>
                    </div>

                    {/* Create Course */}
                    <div className="card">
                        <div className="card-header" style={{
                            background: 'linear-gradient(135deg, var(--warning) 0%, #d97706 100%)',
                            color: 'white',
                            margin: '-1.5rem -1.5rem 1.5rem -1.5rem',
                            padding: '1rem 1.5rem',
                            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
                        }}>
                            Create Course
                        </div>
                        <form onSubmit={handleCourseSubmit}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    required
                                    placeholder="Enter course name"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <input
                                    type="text"
                                    name="description"
                                    className="form-input"
                                    required
                                    placeholder="Course description"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Credits</label>
                                <input
                                    type="number"
                                    name="credits"
                                    className="form-input"
                                    defaultValue="4"
                                    required
                                    min="1"
                                    max="6"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Capacity</label>
                                <input
                                    type="number"
                                    name="capacity"
                                    className="form-input"
                                    defaultValue="60"
                                    required
                                    min="1"
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn w-full"
                                style={{ background: 'linear-gradient(135deg, var(--warning) 0%, #d97706 100%)', color: 'white' }}
                                disabled={loading.course}
                            >
                                {loading.course ? 'Creating...' : 'Create Course'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
