function CourseCard({ course, isSelected, isLocked, missingPrereqs, onToggle }) {
    const handleChange = (e) => {
        if (!isLocked) {
            onToggle(course.courseId, e.target.checked);
        }
    };

    return (
        <div className={`card course-card ${isLocked ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}>
            <div className="flex gap-2">
                <input
                    type="checkbox"
                    className="form-checkbox"
                    checked={isSelected}
                    disabled={isLocked}
                    onChange={handleChange}
                    id={`course-${course.courseId}`}
                />
                <label htmlFor={`course-${course.courseId}`} style={{ flex: 1, cursor: isLocked ? 'not-allowed' : 'pointer' }}>
                    <h4 style={{ marginBottom: '0.25rem' }}>{course.name}</h4>
                    <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {course.faculty ? `${course.faculty.firstName} ${course.faculty.lastName}` : 'TBA'}
                    </p>
                    <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {course.description}
                    </p>
                    {course.credits && (
                        <p style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
                            Credits: {course.credits}
                        </p>
                    )}
                    {course.prerequisites && course.prerequisites.length > 0 && (
                        <div style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                            <span className="text-muted">Prerequisites: </span>
                            {course.prerequisites.map((p, index) => {
                                const isMissing = missingPrereqs.some(mp => mp.prerequisite.courseId === p.prerequisite.courseId);
                                return (
                                    <span key={p.prerequisite.courseId} style={{ color: isMissing ? 'var(--danger)' : 'var(--success)' }}>
                                        {p.prerequisite.name}{index < course.prerequisites.length - 1 ? ', ' : ''}
                                    </span>
                                );
                            })}
                        </div>
                    )}
                </label>
            </div>
        </div>
    );
}

export default CourseCard;
