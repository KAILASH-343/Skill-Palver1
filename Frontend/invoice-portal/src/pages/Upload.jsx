import { useState, useCallback } from 'react';
import { UploadCloud, File, X, Check, AlertCircle, Loader2, Users, Zap, Activity, Server } from 'lucide-react';
import { useStats } from '../context/StatsContext';

export default function Upload() {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const { incrementSuccess, incrementFailure } = useStats();

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (selectedFile) => {
        setErrorMessage('');

        // Validate Size (10MB)
        if (selectedFile.size > 10 * 1024 * 1024) {
            setErrorMessage('File size exceeds 10MB limit.');
            setUploadStatus('error'); // Ensure error status is set for feedback
            return;
        }

        // Validate Type
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (!validTypes.includes(selectedFile.type)) {
            setErrorMessage('Invalid file type. Only PDF, JPG, and PNG are allowed.');
            setUploadStatus('error'); // Ensure error status is set
            return;
        }

        setFile(selectedFile);
        setUploadStatus('idle');
    };

    const handleUpload = async () => {
        if (!file) {
            setErrorMessage('Please select a file');
            setUploadStatus('error');
            return;
        }

        setUploadStatus('uploading');
        setErrorMessage('');

        // MOCK UPLOAD SIMULATION
        // Simulate network delay
        setTimeout(() => {
            // For demo purposes, we'll simulate a 100% success rate if validation passed
            setUploadStatus('success');
            incrementSuccess();
        }, 1500);
    };

    const success = uploadStatus === 'success';
    const error = uploadStatus === 'error';

    const resetUpload = () => {
        setFile(null);
        setUploadStatus('idle');
        setErrorMessage('');
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '32px', maxWidth: '900px' }}>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '0.5rem', fontSize: '2.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
                    Invoice Load Tester
                </h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Validate performance and reliability of your invoice processing pipeline under concurrent simulated user load.
                </p>
            </div>

            <div
                className={`glass-panel ${isDragging ? 'dragging' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                style={{
                    padding: '5rem 2rem',
                    textAlign: 'center',
                    border: '2px dashed var(--glass-border)',
                    borderColor: isDragging || uploadStatus === 'error' ? (uploadStatus === 'error' ? '#ef4444' : 'var(--accent-primary)') : 'var(--glass-border)',
                    transition: 'all 0.3s ease',
                    backgroundColor: isDragging ? 'rgba(99, 102, 241, 0.1)' : 'var(--glass-bg)',
                    cursor: file ? 'default' : 'pointer',
                    position: 'relative',
                    marginBottom: '3rem'
                }}
            >
                {!file && (
                    <input
                        id="fileUpload"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: 0,
                            cursor: 'pointer'
                        }}
                    />
                )}

                {!file ? (
                    <div className="animate-fade-in">
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem auto',
                            color: 'var(--accent-primary)',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <UploadCloud size={36} />
                        </div>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '1.25rem' }}>Drag & Drop your invoice here</h3>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                            or click to browse checks
                        </p>
                        <div style={{
                            display: 'inline-block',
                            marginTop: '1.5rem',
                            padding: '6px 12px',
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)'
                        }}>
                            Supported: PDF, PNG, JPG (Max 10MB)
                        </div>
                    </div>
                ) : (
                    <div className="animate-fade-in" style={{ pointerEvents: uploadStatus === 'uploading' ? 'none' : 'auto' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px',
                            marginBottom: '2.5rem',
                            background: 'rgba(255,255,255,0.03)',
                            padding: '16px',
                            borderRadius: '16px',
                            maxWidth: '400px',
                            margin: '0 auto 2.5rem auto'
                        }}>
                            <div style={{
                                padding: '12px',
                                background: 'rgba(99, 102, 241, 0.1)',
                                borderRadius: '12px',
                                color: 'var(--accent-primary)'
                            }}>
                                <File size={28} />
                            </div>
                            <div style={{ textAlign: 'left' }}>
                                <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{file.name}</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </div>
                            </div>
                        </div>

                        {uploadStatus === 'idle' && (
                            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                <button
                                    onClick={resetUpload}
                                    className="btn btn-ghost"
                                >
                                    <X size={18} /> Cancel
                                </button>
                                <button
                                    id="uploadButton"
                                    onClick={handleUpload}
                                    className="btn btn-primary"
                                    style={{ minWidth: '160px' }}
                                >
                                    <UploadCloud size={18} /> Upload Invoice
                                </button>
                            </div>
                        )}

                        {uploadStatus === 'uploading' && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                <div style={{ position: 'relative' }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: -4, left: -4, right: -4, bottom: -4,
                                        borderRadius: '50%',
                                        border: '2px solid transparent',
                                        borderTopColor: 'var(--accent-primary)',
                                        borderRightColor: 'var(--accent-secondary)',
                                        animation: 'spin 1s linear infinite'
                                    }}></div>
                                    <div style={{
                                        padding: '16px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '50%'
                                    }}>
                                        <Loader2 size={32} style={{ color: 'var(--text-secondary)' }} />
                                    </div>
                                </div>
                                <div style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: '500' }}>Uploading to secure server...</div>
                            </div>
                        )}

                        {success && (
                            <div id="successMessage" style={{ color: '#4ade80', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    padding: '16px',
                                    background: 'rgba(74, 222, 128, 0.1)',
                                    borderRadius: '50%',
                                    boxShadow: '0 0 0 8px rgba(74, 222, 128, 0.05)'
                                }}>
                                    <Check size={40} />
                                </div>
                                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Invoice uploaded successfully</h3>
                                <button
                                    onClick={resetUpload}
                                    className="btn btn-ghost"
                                    style={{ marginTop: '0.5rem' }}
                                >
                                    Upload Another File
                                </button>
                            </div>
                        )}

                        {error && (
                            <div id="errorMessage" style={{ color: '#ef4444', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    padding: '16px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    borderRadius: '50%',
                                    boxShadow: '0 0 0 8px rgba(239, 68, 68, 0.05)'
                                }}>
                                    <AlertCircle size={40} />
                                </div>
                                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Upload Failed</h3>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: '#fca5a5', maxWidth: '400px' }}>
                                    {errorMessage}
                                </p>
                                <button
                                    onClick={resetUpload}
                                    className="btn btn-ghost"
                                    style={{ marginTop: '0.5rem' }}
                                >
                                    Try Again
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Activity size={20} color="var(--accent-secondary)" /> Load Testing Overview
                </h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px'
                }}>
                    <InfoCard
                        label="Expected Users"
                        value="100"
                        subtext="Simulated Concurrent"
                        icon={<Users size={20} color="#60a5fa" />}
                    />
                    <InfoCard
                        label="Stress Limit"
                        value="300"
                        subtext="Max Concurrent Users"
                        icon={<Zap size={20} color="#f472b6" />}
                    />
                    <InfoCard
                        label="Tool Used"
                        value="Apache JMeter"
                        subtext="Version 5.6.3"
                        icon={<Server size={20} color="#a78bfa" />}
                    />
                    <InfoCard
                        label="Key Metrics"
                        value="4 Tracked"
                        subtext="CPU, RAM, Network"
                        icon={<Activity size={20} color="#34d399" />}
                    />
                </div>
            </div>
        </div>
    );
}

function InfoCard({ label, value, subtext, icon }) {
    return (
        <div className="glass-panel" style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'rgba(30, 41, 59, 0.3)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{label}</span>
                <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    {icon}
                </div>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', opacity: 0.8 }}>{subtext}</div>
        </div>
    );
}
