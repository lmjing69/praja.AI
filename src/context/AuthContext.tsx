import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';

// Types
export type UserRole = 'citizen' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    phone?: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (user: Omit<User, 'id'>, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define hardcoded admin for simulation
const ADMIN_EMAIL = 'admin@praja.ai';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize Auth Listener
    useEffect(() => {
        // 1. Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                // Map Supabase user to our User type
                // Note: For hackathon speed, we store 'role' in user_metadata
                setUser({
                    id: session.user.id,
                    email: session.user.email || '',
                    name: session.user.user_metadata.name || 'Citizen',
                    role: session.user.user_metadata.role || 'citizen',
                    avatar: session.user.user_metadata.avatar
                });
            }
            setIsLoading(false);
        });

        // 2. Listen for changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                setUser({
                    id: session.user.id,
                    email: session.user.email || '',
                    name: session.user.user_metadata.name || 'Citizen',
                    role: session.user.user_metadata.role || 'citizen',
                    avatar: session.user.user_metadata.avatar
                });
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        setIsLoading(true);
        // Special Demo Override
        if (email === ADMIN_EMAIL && password === 'password') {
            // Simulate Admin for Jury if Supabase auth fails or is empty
            const adminUser: User = {
                id: 'admin-demo',
                name: 'System Admin',
                email: 'admin@praja.ai',
                role: 'admin',
                avatar: '🛡️'
            };
            setUser(adminUser);
            setIsLoading(false);
            return true;
        }

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        setIsLoading(false);
        return !error;
    };

    const signup = async (userData: Omit<User, 'id'>, password: string): Promise<boolean> => {
        setIsLoading(true);

        const { error } = await supabase.auth.signUp({
            email: userData.email,
            password: password,
            options: {
                data: {
                    name: userData.name,
                    role: userData.role,
                    avatar: userData.avatar
                }
            }
        });

        setIsLoading(false);
        return !error;
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
