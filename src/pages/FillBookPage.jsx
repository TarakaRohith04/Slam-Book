import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import QuestionInput from '../components/UI/QuestionInput';

const FillBookPage = () => {
    const { bookId } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [guestName, setGuestName] = useState('');

    useEffect(() => {
        const loadedBook = storageService.getBookById(bookId);
        if (loadedBook) {
            setBook(loadedBook);
        }
        setLoading(false);
    }, [bookId]);

    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!guestName.trim()) return alert("Please enter your name so they know it's you!");

        setSubmitting(true);
        setTimeout(() => {
            storageService.saveEntry({
                bookId,
                guestName,
                answers
            });
            setSubmitting(false);
            setCompleted(true);
        }, 1000);
    };

    if (loading) return <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>Loading...</div>;
    if (!book) return <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}><h2>Book not found</h2></div>;

    if (completed) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center', maxWidth: '600px' }}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ background: 'var(--surface)', padding: '3rem', borderRadius: 'var(--radius)', border: '1px solid var(--accent)' }}
                >
                    <CheckCircle size={64} color="var(--accent)" style={{ marginBottom: '1rem' }} />
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Sent!</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Your answers have been added to <strong>{book.title}</strong>.
                    </p>
                    <button onClick={() => navigate('/')} className="btn btn-primary">Create Your Own Book</button>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem', maxWidth: '700px' }}>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem' }}>Slam Book Request</p>
                <h1 style={{ fontSize: '2.5rem' }}>{book.title}</h1>
            </header>

            <form onSubmit={handleSubmit}>
                <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius)', marginBottom: '2rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600, fontSize: '1.2rem' }}>First, what is your name?</label>
                    <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Your Name"
                        className="btn-ghost"
                        style={{ width: '100%', textAlign: 'left', fontSize: '1.5rem', borderBottom: '2px solid var(--primary)', borderRadius: 0, padding: '0.5rem 0' }}
                        required
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {book.questions.map((q) => (
                        <div key={q.id}>
                            <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-muted)', fontSize: '1.1rem' }}>{q.label}</label>
                            <QuestionInput
                                question={q}
                                value={answers[q.id]}
                                onChange={(val) => handleAnswerChange(q.id, val)}
                            />
                        </div>
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '3rem', padding: '1rem', fontSize: '1.2rem' }}
                >
                    {submitting ? 'Sending...' : <><Send size={20} style={{ marginRight: '0.5rem' }} /> Send Answers</>}
                </button>
            </form>
        </div>
    );
};

export default FillBookPage;
