import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';

const LandingPage = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', overflow: 'hidden', position: 'relative' }}>

            {/* Background Elements */}
            <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '500px', height: '500px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.2, borderRadius: '50%', zIndex: -1 }} />
            <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '600px', height: '600px', background: 'var(--secondary)', filter: 'blur(180px)', opacity: 0.2, borderRadius: '50%', zIndex: -1 }} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="container"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <Sparkles size={16} color="var(--accent)" />
                    <span style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 600 }}>The Modern Way to Connect</span>
                </motion.div>

                <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                    Your Friendship <br />
                    <span className="gradient-text">Digital Slam Book</span>
                </h1>

                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    Create custom questions, share the link with friends, and collect their memories forever. It's nostalgic, fun, and completely digital.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/register" className="btn btn-primary">
                        Get Started <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                    <Link to="/login" className="btn btn-ghost">
                        Login
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default LandingPage;
