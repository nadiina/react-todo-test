import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Login from "../pages/Login.jsx";

jest.mock('../context/AuthContext', () => ({
    useAuth: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
}));

describe('Login Component', () => {
    const mockLogin = jest.fn();

    beforeEach(() => {
        useAuth.mockReturnValue({ login: mockLogin });
        jest.clearAllMocks();
    });

    const renderComponent = () => {
        render(
            <BrowserRouter>
                <Login />
            </BrowserRouter>
        );
    };

    test('renders the login form correctly', () => {
        renderComponent();

        expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument();
        expect(screen.getByLabelText("Ім'я користувача")).toBeInTheDocument();
        expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Увійти' })).toBeInTheDocument();
    });

    test('successfully logs in and redirects', async () => {
        mockLogin.mockResolvedValueOnce();
        renderComponent();

        fireEvent.change(screen.getByLabelText("Ім'я користувача"), { target: { value: 'testuser' } });
        fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: 'password123' } });

        fireEvent.click(screen.getByRole('button', { name: 'Увійти' }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith('testuser', 'password123');
            expect(mockNavigate).toHaveBeenCalledWith('/todo');
        });
    });

    test('displays error message on failed login', async () => {
        mockLogin.mockRejectedValueOnce(new Error('Auth failed'));
        renderComponent();

        fireEvent.change(screen.getByLabelText("Ім'я користувача"), { target: { value: 'wronguser' } });
        fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: 'wrongpass' } });

        fireEvent.click(screen.getByRole('button', { name: 'Увійти' }));

        await waitFor(() => {
            expect(screen.getByText('Невірний логін або пароль')).toBeInTheDocument();
        });
    });
});