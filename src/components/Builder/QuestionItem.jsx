import React from 'react';
import { Trash2, GripVertical, Type, Calendar, Image as ImageIcon, AlignLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const QUESTION_TYPES = [
    { id: 'text', label: 'Short Text', icon: <Type size={16} /> },
    { id: 'long_text', label: 'Long Text', icon: <AlignLeft size={16} /> },
    { id: 'date', label: 'Date', icon: <Calendar size={16} /> },
    { id: 'image', label: 'Image', icon: <ImageIcon size={16} /> },
];

const QuestionItem = ({ question, index, onChange, onDelete }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
                background: 'var(--surface)',
                padding: '1.5rem',
                borderRadius: 'var(--radius)',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                border: '1px solid rgba(255,255,255,0.05)'
            }}
        >
            <div style={{ color: 'var(--text-muted)', cursor: 'grab', marginTop: '0.5rem' }}>
                <GripVertical size={20} />
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                    type="text"
                    value={question.label}
                    onChange={(e) => onChange(question.id, { label: e.target.value })}
                    placeholder="What do you want to ask?"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '2px solid rgba(255,255,255,0.1)',
                        color: 'var(--text)',
                        fontSize: '1.2rem',
                        fontWeight: 500,
                        padding: '0.5rem 0',
                        width: '100%',
                        fontFamily: 'var(--font-display)',
                        outline: 'none'
                    }}
                    autoFocus
                />

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {QUESTION_TYPES.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => onChange(question.id, { type: type.id })}
                            style={{
                                padding: '0.4rem 0.8rem',
                                borderRadius: '6px',
                                background: question.type === type.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                color: question.type === type.id ? 'white' : 'var(--text-muted)',
                                fontSize: '0.85rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                border: '1px solid',
                                borderColor: question.type === type.id ? 'var(--primary)' : 'transparent',
                                transition: 'all 0.2s'
                            }}
                        >
                            {type.icon} {type.label}
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={() => onDelete(question.id)}
                style={{
                    color: 'var(--text-muted)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    background: 'transparent'
                }}
                className='btn-delete'
            >
                <Trash2 size={20} />
            </button>
        </motion.div>
    );
};

export default QuestionItem;
