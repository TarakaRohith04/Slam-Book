import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Save, ArrowLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionItem from '../components/Builder/QuestionItem';
import { storageService } from '../services/storage';

const DEFAULT_QUESTIONS = [
    { id: '1', type: 'text', label: 'What is your name?' },
    { id: '2', type: 'text', label: 'What is your nickname?' },
    { id: '3', type: 'date', label: 'When is your birthday?' },
    { id: '4', type: 'image', label: 'Upload a selfie!' },
];

const BuilderPage = () => {
    const navigate = useNavigate();
    const { bookId } = useParams();
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState('My Awesome Slam Book');
    const [questions, setQuestions] = useState([]);

    useEffect(() => {
        if (bookId) {
            // Load existing book
            const book = storageService.getBookById(bookId);
            if (book) {
                setTitle(book.title);
                setQuestions(book.questions);
            }
        } else {
            // Init with defaults
            setQuestions(DEFAULT_QUESTIONS.map(q => ({ ...q, id: uuidv4() })));
        }
    }, [bookId]);

    const handleAddQuestion = () => {
        setQuestions([
            ...questions,
            { id: uuidv4(), type: 'text', label: '' }
        ]);
    };

    const handleUpdateQuestion = (id, updates) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, ...updates } : q));
    };

    const handleDeleteQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const handleSave = () => {
        if (!title.trim()) return alert('Please enter a title');
        if (questions.length === 0) return alert('Please add at least one question');

        setLoading(true);
        // Simulate network delay for effect
        setTimeout(() => {
            const book = {
                id: bookId || uuidv4(),
                title,
                questions,
                theme: 'default' // Future proofing
            };
            storageService.saveBook(book);
            setLoading(false);
            navigate(`/book/${book.id}`); // Go to View/Dashboard page
        }, 800);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem 4rem', maxWidth: '800px' }}>
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
                <button onClick={() => navigate('/')} className="btn btn-ghost" style={{ padding: '0.5rem' }}>
                    <ArrowLeft size={24} />
                </button>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={handleSave}
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ minWidth: '120px' }}
                    >
                        {loading ? <Loader2 className="spin" size={20} /> : <><Save size={18} style={{ marginRight: '0.5rem' }} /> Save Book</>}
                    </button>
                </div>
            </header>

            <div style={{ marginBottom: '3rem' }}>
                <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Book Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '2px solid rgba(255,255,255,0.2)',
                        color: 'var(--text)',
                        fontSize: '2.5rem',
                        fontWeight: 700,
                        width: '100%',
                        padding: '0.5rem 0',
                        fontFamily: 'var(--font-display)',
                        outline: 'none'
                    }}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <AnimatePresence>
                    {questions.map((q, index) => (
                        <QuestionItem
                            key={q.id}
                            question={q}
                            index={index}
                            onChange={handleUpdateQuestion}
                            onDelete={handleDeleteQuestion}
                        />
                    ))}
                </AnimatePresence>
            </div>

            <motion.button
                layout
                onClick={handleAddQuestion}
                className="btn btn-ghost"
                style={{ width: '100%', marginTop: '2rem', borderStyle: 'dashed', padding: '1.5rem', color: 'var(--text-muted)' }}
                whileHover={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--accent)', color: 'var(--accent)' }}
            >
                <Plus size={24} />
                <span style={{ marginLeft: '0.5rem' }}>Add New Question</span>
            </motion.button>

            <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default BuilderPage;
