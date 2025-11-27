import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import CourseCard from '../components/CourseCard';
import Alert from '../components/Alert';
import { courseAPI, studentAPI } from '../services/api';

function StudentDashboard() {
    const [user, setUser] = useState(null);
    const [allCourses, setAllCourses] = useState([]);
    const [completedCourses, setCompletedCourses] = useState([]);
    const [selectedCourses, setSelectedCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);

            // Fetch all required data
            const [coursesRes, completedRes, userRes] = await Promise.all([
                courseAPI.getAllCourses(),
                studentAPI.getCompletedCourses().catch(() => ({ data: [] })),
                courseAPI.getCurrentUser().catch(() => ({ data: { name: 'Student' } }))
            ]);

            // Ensure data is always an array
            setAllCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
            setCompletedCourses(Array.isArray(completedRes.data) ? completedRes.data : []);
            setUser(userRes.data);

            // Try to load existing selection
            try {
                const selectionRes = await courseAPI.getSelection();
                if (Array.isArray(selectionRes.data)) {
                    setSelectedCourses(selectionRes.data.map(sc => sc.course.courseId));
                }
            } catch (error) {
                // No existing selection
                console.log('No existing selection');
            }
        } catch (error) {
            console.error('Error loading data:', error);
            setAlert({
                type: 'error',
                message: 'Failed to load course data. Please ensure the backend is running.'
            });
            // Set empty arrays on error to prevent filter errors
            setAllCourses([]);
            setCompletedCourses([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCourseToggle = (courseId, isChecked) => {
        if (isChecked) {
            // Check prerequisites
            const course = allCourses.find(c => c.courseId === courseId);
            if (course && course.prerequisites) {
                const missingPrereqs = course.prerequisites.filter(
                    p => !completedCourses.some(c => c.courseId === p.prerequisite.courseId) && !selectedCourses.includes(p.prerequisite.courseId)
                );
                if (missingPrereqs.length > 0) {
                    setAlert({
                        type: 'warning',
                        message: `Cannot select ${course.name}. Missing prerequisites: ${missingPrereqs.map(p => p.prerequisite.name).join(', ')}`
                    });
                    return;
                }
            }

            if (selectedCourses.length >= 6) {
                setAlert({ type: 'warning', message: 'You can select a maximum of 6 courses.' });
                return;
            }
            setSelectedCourses([...selectedCourses, courseId]);
        } else {
            // When deselecting, check if any selected courses depend on this one
            const dependentCourses = selectedCourses.filter(id => {
                const c = allCourses.find(course => course.courseId === id);
                return c && c.prerequisites && c.prerequisites.some(p => p.prerequisite.courseId === courseId);
            });

            if (dependentCourses.length > 0) {
                // Automatically deselect dependent courses
                const dependentIds = dependentCourses;
                const newSelection = selectedCourses.filter(id => id !== courseId && !dependentIds.includes(id));
                setSelectedCourses(newSelection);
                setAlert({
                    type: 'info',
                    message: `Deselected ${courseId} and its dependent courses: ${dependentCourses.map(id => allCourses.find(c => c.courseId === id).name).join(', ')}`
                });
            } else {
                setSelectedCourses(selectedCourses.filter(id => id !== courseId));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (selectedCourses.length < 4 || selectedCourses.length > 6) {
            setAlert({ type: 'warning', message: 'Please select between 4 and 6 courses.' });
            return;
        }

        // Check prerequisites - must be either completed OR selected in current selection
        for (const courseId of selectedCourses) {
            const course = allCourses.find(c => c.courseId === courseId);
            if (course && course.prerequisites) {
                const missingPrereqs = course.prerequisites.filter(
                    p => !completedCourses.some(c => c.courseId === p.prerequisite.courseId) && !selectedCourses.includes(p.prerequisite.courseId)
                );
                if (missingPrereqs.length > 0) {
                    setAlert({
                        type: 'error',
                        message: `Cannot submit: Missing prerequisites for ${course.name}`
                    });
                    return;
                }
            }
        }

        setSubmitting(true);
        try {
            await courseAPI.submitSelection(selectedCourses);
            setAlert({ type: 'success', message: 'Course selection saved successfully!' });
        } catch (error) {
            setAlert({
                type: 'error',
                message: error.response?.data || 'Failed to save selection. Please try again.'
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="text-center">
                    <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
                    <p className="text-muted">Loading courses...</p>
                </div>
            </div>
        );
    }

    // Calculate available courses after loading check
    const availableCourses = allCourses.filter(
        course => !completedCourses.some(c => c.courseId === course.courseId)
    );

    const selectionCount = selectedCourses.length;
    const countColor = selectionCount >= 4 && selectionCount <= 6 ? 'var(--success)' : 'var(--danger)';

    return (
        <div style={{ minHeight: '100vh' }}>
            <Navbar user={user} />

            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div>
                        <h2>Course Selection</h2>
                        <p className="text-muted">Select between 4 and 6 courses for the upcoming semester</p>
                    </div>
                    <div className="card" style={{ padding: '1rem 1.5rem', minWidth: '150px' }}>
                        <h4 style={{ margin: 0 }}>
                            Selected: <span style={{ color: countColor }}>{selectionCount}</span>/6
                        </h4>
                    </div>
                </div>

                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        onClose={() => setAlert(null)}
                    />
                )}

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
                        {availableCourses.length === 0 ? (
                            <div className="card" style={{ gridColumn: '1 / -1' }}>
                                <p className="text-center text-muted">No courses available for selection.</p>
                            </div>
                        ) : (
                            availableCourses.map(course => {
                                // Check if prerequisites are met (either completed OR currently selected)
                                const missingPrereqs = course.prerequisites
                                    ? course.prerequisites.filter(p =>
                                        !completedCourses.some(c => c.courseId === p.prerequisite.courseId) &&
                                        !selectedCourses.includes(p.prerequisite.courseId)
                                    )
                                    : [];
                                const isLocked = missingPrereqs.length > 0;
                                const isSelected = selectedCourses.includes(course.courseId);

                                return (
                                    <CourseCard
                                        key={course.courseId}
                                        course={course}
                                        isSelected={isSelected}
                                        isLocked={isLocked}
                                        missingPrereqs={missingPrereqs}
                                        onToggle={handleCourseToggle}
                                    />
                                );
                            })
                        )}
                    </div>

                    <div className="text-right">
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={submitting || selectionCount < 4 || selectionCount > 6}
                        >
                            {submitting ? (
                                <>
                                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                    Submitting...
                                </>
                            ) : (
                                'Submit Selection'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default StudentDashboard;
