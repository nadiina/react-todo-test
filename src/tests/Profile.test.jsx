import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useAuth } from '../context/AuthContext';
import Profile from "../pages/Profile.jsx";

jest.mock('../context/AuthContext', () => ({
    useAuth: jest.fn(),
}));

describe('Profile Component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders loading state when user is null', () => {
        useAuth.mockReturnValue({ user: null });
        render(<Profile />);

        expect(screen.getByText('Завантаження...')).toBeInTheDocument();
    });

    test('renders user data correctly for male user', () => {
        useAuth.mockReturnValue({
            user: {
                username: 'johndoe',
                email: 'john@example.com',
                first_name: 'John',
                gender: 'M',
                birth_date: '1990-05-15'
            }
        });
        render(<Profile />);

        expect(screen.getByRole('heading', { name: 'Профіль користувача' })).toBeInTheDocument();
        expect(screen.getByText('johndoe')).toBeInTheDocument();
        expect(screen.getByText('john@example.com')).toBeInTheDocument();
        expect(screen.getByText('John')).toBeInTheDocument();
        expect(screen.getByText('Чоловіча')).toBeInTheDocument();
        expect(screen.getByText('1990-05-15')).toBeInTheDocument();
    });

    test('renders gender correctly for female user', () => {
        useAuth.mockReturnValue({
            user: {
                username: 'janedoe',
                gender: 'F'
            }
        });
        render(<Profile />);

        expect(screen.getByText('Жіноча')).toBeInTheDocument();
    });

    test('renders only provided fields and hides missing ones', () => {
        useAuth.mockReturnValue({
            user: {
                username: 'minimalist'
            }
        });
        render(<Profile />);

        expect(screen.getByText('minimalist')).toBeInTheDocument();
        expect(screen.queryByText('Email')).not.toBeInTheDocument();
        expect(screen.queryByText("Ім'я")).not.toBeInTheDocument();
        expect(screen.queryByText('Стать')).not.toBeInTheDocument();
        expect(screen.queryByText('Дата народження')).not.toBeInTheDocument();
    });
});