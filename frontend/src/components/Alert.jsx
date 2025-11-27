function Alert({ type = 'info', message, onClose }) {
    const alertClass = `alert alert-${type}`;

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    return (
        <div className={alertClass}>
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{icons[type]}</span>
            <span style={{ flex: 1 }}>{message}</span>
            {onClose && (
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: 'inherit'
                    }}
                >
                    ×
                </button>
            )}
        </div>
    );
}

export default Alert;
