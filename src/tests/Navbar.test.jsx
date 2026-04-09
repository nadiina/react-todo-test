import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from "../components/Navbar.jsx";

jest.mock('../context/AuthContext', () => ({
    useAuth: jest.fn(),
}));

describe('Navbar Component', () => {
    const mockLogout = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    const renderNavbar = () => {
        render(
            <BrowserRouter>
                <Navbar />
            </BrowserRouter>
        );
    };

    test('renders correctly for unauthenticated user', () => {
        useAuth.mockReturnValue({ user: null, logout: mockLogout });
        renderNavbar();

        expect(screen.getByText('ToDo App')).toBeInTheDocument();
        expect(screen.getByText('Про додаток')).toBeInTheDocument();
        expect(screen.getByText('Вхід')).toBeInTheDocument();
        expect(screen.getByText('Реєстрація')).toBeInTheDocument();

        expect(screen.queryByText('Завдання')).not.toBeInTheDocument();
        expect(screen.queryByText('Профіль')).not.toBeInTheDocument();
    });

    test('renders correctly for authenticated user', () => {
        useAuth.mockReturnValue({ user: { username: 'testuser' }, logout: mockLogout });
        renderNavbar();

        expect(screen.getByText('Завдання')).toBeInTheDocument();
        expect(screen.getByText('Профіль')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Вихід/i })).toBeInTheDocument();

        expect(screen.queryByText('Вхід')).not.toBeInTheDocument();
        expect(screen.queryByText('Реєстрація')).not.toBeInTheDocument();
    });

    test('calls logout function when logout button is clicked', () => {
        useAuth.mockReturnValue({ user: { username: 'testuser' }, logout: mockLogout });
        renderNavbar();

        const logoutButton = screen.getByRole('button', { name: /Вихід/i });
        fireEvent.click(logoutButton);

        expect(mockLogout).toHaveBeenCalledTimes(1);
    });

    test('toggles mobile menu on button click', () => {
        useAuth.mockReturnValue({ user: null, logout: mockLogout });
        const { container } = render(
            <BrowserRouter>
                <Navbar />
            </BrowserRouter>
        );

        expect(screen.getAllByText('Про додаток')).toHaveLength(1);

        const toggleButton = container.querySelector('button');
        fireEvent.click(toggleButton);

        expect(screen.getAllByText('Про додаток')).toHaveLength(2);

        fireEvent.click(toggleButton);

        expect(screen.getAllByText('Про додаток')).toHaveLength(1);
    });
});