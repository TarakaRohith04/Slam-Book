import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Share2, User, ChevronRight, Copy, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ViewBookPage = () => {
    const { bookId } = useParams();
    const [book, setBook] = useState(null);
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const b = storageService.getBookById(bookId);
        const e = storageService.getEntriesByBookId(bookId);
        setBook(b);
        setEntries(e);
        setLoading(false);
    }, [bookId]);

    const copyLink = () => {
        const url = `${window.location.origin}/s/${bookId}`;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) return <div className="container" style={{ paddingTop: '4rem' }}>Loading...</div>;
    if (!book) return <div className="container" style={{ paddingTop: '4rem' }}><h2>Book not found</h2></div>;

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>

            {/* Header / Dashboard */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{book.title}</h1>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)' }}>
                        <BookOpen size={18} />
                        <span>{entries.length} {entries.length === 1 ? 'Page' : 'Pages'} filled</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Link to={`/edit/${bookId}`} className="btn btn-ghost">Edit Book</Link>
                    <button onClick={copyLink} className="btn btn-primary" style={{ minWidth: '160px' }}>
                        {copied ? 'Copied!' : <><Share2 size={18} style={{ marginRight: '0.5rem' }} /> Share Link</>}
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '2rem' }}>

                {/* Sidebar: List of Entries */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', overflow: 'hidden', height: 'fit-content' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', fontWeight: 600, color: 'var(--text-muted)' }}>Friends</div>
                    {entries.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No one has signed your book yet. Share the link!
                        </div>
                    ) : (
                        <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                            {entries.map((entry) => (
                                <div
                                    key={entry.id}
                                    onClick={() => setSelectedEntry(entry)}
                                    style={{
                                        padding: '1rem',
                                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                                        cursor: 'pointer',
                                        background: selectedEntry?.id === entry.id ? 'rgba(255,51,102,0.1)' : 'transparent',
                                        borderLeft: selectedEntry?.id === entry.id ? '3px solid var(--primary)' : '3px solid transparent',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                                            {entry.guestName.charAt(0).toUpperCase()}
                                        </div>
                                        <span style={{ fontWeight: 500 }}>{entry.guestName}</span>
                                    </div>
                                    <ChevronRight size={16} color="var(--text-muted)" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* content: Entry Detail ("The Page") */}
                <div style={{ position: 'relative' }}>
                    <AnimatePresence mode='wait'>
                        {selectedEntry ? (
                            <motion.div
                                key={selectedEntry.id}
                                initial={{ opacity: 0, x: 20, rotateY: 10 }}
                                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                exit={{ opacity: 0, x: -20, rotateY: -10 }}
                                transition={{ duration: 0.4 }}
                                style={{
                                    background: '#fff',
                                    color: '#1a1a1a',
                                    borderRadius: '4px',
                                    padding: '3rem',
                                    minHeight: '600px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                    position: 'relative',
                                    transformStyle: 'preserve-3d'
                                }}
                            >
                                {/* Binding effect */}
                                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to right, rgba(0,0,0,0.1), transparent)', zIndex: 1 }} />

                                <div style={{ borderBottom: '2px solid #eee', paddingBottom: '1rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                    <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', color: 'var(--primary)', lineHeight: 1 }}>{selectedEntry.guestName}</h2>
                                    <span style={{ color: '#888', fontSize: '0.9rem' }}>{new Date(selectedEntry.submittedAt).toLocaleDateString()}</span>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {book.questions.map(q => (
                                        <div key={q.id}>
                                            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#888', marginBottom: '0.3rem' }}>{q.label}</h4>

                                            {q.type === 'image' && selectedEntry.answers[q.id] ? (
                                                <img src={selectedEntry.answers[q.id]} alt="Answer" style={{ maxWidth: '100%', borderRadius: '8px', maxHeight: '300px' }} />
                                            ) : (
                                                <p style={{ fontSize: '1.2rem', fontFamily: 'cursive', color: '#333' }}>
                                                    {selectedEntry.answers[q.id] || <span style={{ color: '#ccc' }}>-</span>}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div style={{ marginTop: '3rem', textAlign: 'center', color: '#ccc', fontStyle: 'italic' }}>
                                    ~ Digital Slam Book ~
                                </div>
                            </motion.div>
                        ) : (
                            <div style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: 'var(--radius)', color: 'var(--text-muted)' }}>
                                Select a friend to view their page
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ViewBookPage;
