import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Register from "../pages/Register.jsx";

jest.mock('../context/AuthContext', () => ({
    useAuth: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
}));

describe('Register Component', () => {
    const mockRegisterUser = jest.fn();

    beforeEach(() => {
        useAuth.mockReturnValue({ registerUser: mockRegisterUser });
        jest.clearAllMocks();
    });

    const renderComponent = () => {
        render(
            <BrowserRouter>
                <Register />
            </BrowserRouter>
        );
    };

    test('renders the registration form correctly', () => {
        renderComponent();

        expect(screen.getByRole('heading', { name: /Реєстрація/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/Ім'я користувача/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Пароль/i)).toBeInTheDocument();
    });

    test('shows validation errors when submitting an empty form', async () => {
        renderComponent();

        const submitButton = screen.getByRole('button', { name: /Зареєструватися/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(/Це поле обов'язкове/i)).toBeInTheDocument();
            expect(screen.getByText(/Введіть email/i)).toBeInTheDocument();
            expect(screen.getByText(/Введіть пароль/i)).toBeInTheDocument();
        });
    });

    test('successfully registers and redirects to home page', async () => {
        mockRegisterUser.mockResolvedValueOnce(); // Simulate successful server response
        renderComponent();

        fireEvent.change(screen.getByLabelText(/Ім'я користувача/i), { target: { value: 'testuser' } });
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText(/Пароль/i), { target: { value: 'password123' } });

        // Submit the form
        fireEvent.click(screen.getByRole('button', { name: /Зареєструватися/i }));

        await waitFor(() => {
            // Check if context method was called with proper data
            expect(mockRegisterUser).toHaveBeenCalledWith({
                username: 'testuser',
                email: 'test@example.com',
                password: 'password123',
                gender: '',
                birth_date: ''
            });
            // Check if redirection was triggered
            expect(mockNavigate).toHaveBeenCalledWith('/');
        });
    });

    test('handles server error during registration', async () => {
        const errorMessage = { detail: 'User already exists' };
        // Simulate a rejected promise from the server
        mockRegisterUser.mockRejectedValueOnce({ response: { data: errorMessage } });

        renderComponent();

        fireEvent.change(screen.getByLabelText(/Ім'я користувача/i), { target: { value: 'testuser' } });
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText(/Пароль/i), { target: { value: 'password123' } });

        fireEvent.click(screen.getByRole('button', { name: /Зареєструватися/i }));

        await waitFor(() => {
            expect(screen.getByText(JSON.stringify(errorMessage))).toBeInTheDocument();
        });
    });
});