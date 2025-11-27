function CourseCard({ course, isSelected, isLocked, missingPrereqs, onToggle }) {
    const handleChange = (e) => {
        if (!isLocked) {
            onToggle(course.id, e.target.checked);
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
                    id={`course-${course.id}`}
                />
                <label htmlFor={`course-${course.id}`} style={{ flex: 1, cursor: isLocked ? 'not-allowed' : 'pointer' }}>
                    <h4 style={{ marginBottom: '0.25rem' }}>{course.name}</h4>
                    <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {course.professor ? course.professor.name : 'TBA'}
                    </p>
                    <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {course.description}
                    </p>
                    {course.credits && (
                        <p style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
                            Credits: {course.credits}
                        </p>
                    )}
                    {isLocked && missingPrereqs.length > 0 && (
                        <div className="text-danger" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                            🔒 Requires: {missingPrereqs.map(p => p.name).join(', ')}
                        </div>
                    )}
                </label>
            </div>
        </div>
    );
}

export default CourseCard;
