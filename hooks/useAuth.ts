import { useState, useEffect } from 'react';

// Mock Auth Hook
// In a real app, this would wrap Supabase Auth or NextAuth
export function useAuth() {
    // Start with isLoading = true to prevent premature redirects
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Simulate checking auth state on mount
    useEffect(() => {
        // Check localStorage
        const storedAuth = localStorage.getItem('waypass_auth');
        setIsAuthenticated(!!storedAuth);
        setIsLoading(false);
    }, []);

    const login = () => {
        localStorage.setItem('waypass_auth', 'true');
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem('waypass_auth');
        setIsAuthenticated(false);
    };

    return { isAuthenticated, login, logout, isLoading };
}
