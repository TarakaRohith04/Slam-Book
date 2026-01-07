import React from 'react';

const QuestionInput = ({ question, value, onChange }) => {
    const commonStyle = {
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 'var(--radius)',
        color: 'var(--text)',
        padding: '1rem',
        width: '100%',
        fontFamily: 'inherit',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.2s'
    };

    const focusStyle = (e) => (e.target.style.borderColor = 'var(--primary)');
    const blurStyle = (e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)');

    switch (question.type) {
        case 'long_text':
            return (
                <textarea
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Type your answer here..."
                    rows={4}
                    style={{ ...commonStyle, resize: 'vertical' }}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                />
            );

        case 'date':
            return (
                <input
                    type="date"
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    style={{ ...commonStyle, colorScheme: 'dark' }} // Supports dark mode calendar
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                />
            );

        case 'image':
            return (
                <div>
                    <input
                        type="text"
                        value={value || ''}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="Paste image URL here..."
                        style={commonStyle}
                        onFocus={focusStyle}
                        onBlur={blurStyle}
                    />
                    {value && (
                        <div style={{ marginTop: '0.5rem', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <img src={value} alt="Preview" style={{ maxWidth: '100%', display: 'block' }} onError={(e) => e.target.style.display = 'none'} />
                        </div>
                    )}
                </div>
            );

        case 'text':
        default:
            return (
                <input
                    type="text"
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Type your answer here..."
                    style={commonStyle}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                />
            );
    }
};

export default QuestionInput;
