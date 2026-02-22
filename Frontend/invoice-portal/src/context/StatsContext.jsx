import { createContext, useContext, useState, useEffect } from 'react';

const StatsContext = createContext(null);

export const StatsProvider = ({ children }) => {
    // Initialize from localStorage or default to 0/mock values
    const [totalAttempts, setTotalAttempts] = useState(() => {
        return parseInt(localStorage.getItem('invoice_portal_total_attempts') || '0');
    });

    const [successfulUploads, setSuccessfulUploads] = useState(() => {
        return parseInt(localStorage.getItem('invoice_portal_success_uploads') || '0');
    });

    const [failedUploads, setFailedUploads] = useState(() => {
        return parseInt(localStorage.getItem('invoice_portal_failed_uploads') || '0');
    });

    // In a real app, this would be calculated from actual request times
    const avgResponseTime = 1.8;

    // Persist to localStorage whenever stats change
    useEffect(() => {
        localStorage.setItem('invoice_portal_total_attempts', totalAttempts.toString());
        localStorage.setItem('invoice_portal_success_uploads', successfulUploads.toString());
        localStorage.setItem('invoice_portal_failed_uploads', failedUploads.toString());
    }, [totalAttempts, successfulUploads, failedUploads]);

    const incrementSuccess = () => {
        setTotalAttempts(prev => prev + 1);
        setSuccessfulUploads(prev => prev + 1);
    };

    const incrementFailure = () => {
        setTotalAttempts(prev => prev + 1);
        setFailedUploads(prev => prev + 1);
    };

    return (
        <StatsContext.Provider value={{
            totalAttempts,
            successfulUploads,
            failedUploads,
            avgResponseTime,
            incrementSuccess,
            incrementFailure
        }}>
            {children}
        </StatsContext.Provider>
    );
};

export const useStats = () => {
    const context = useContext(StatsContext);
    if (!context) {
        throw new Error('useStats must be used within a StatsProvider');
    }
    return context;
};
