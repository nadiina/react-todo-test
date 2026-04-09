import { renderHook, act } from '@testing-library/react';
import api from '../api/axios';
import {AuthProvider, useAuth} from "../context/AuthContext.jsx";

jest.mock('../api/axios');

describe('AuthContext', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        localStorage.clear();
    });

    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    test('initializes with null user if localStorage is empty', async () => {
        const { result } = renderHook(() => useAuth(), { wrapper });

        expect(result.current.user).toBeNull();
        expect(result.current.loading).toBe(false);
    });

    test('successful login sets token and user data', async () => {
        api.post.mockResolvedValueOnce({ data: { token: 'fake-jwt-token' } });
        api.get.mockResolvedValueOnce({ data: { email: 'test@example.com' } });

        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
            await result.current.login('testuser', 'password');
        });

        // Verify storage and state changes
        expect(localStorage.getItem('token')).toBe('fake-jwt-token');
        expect(result.current.user.username).toBe('testuser');
        expect(result.current.user.email).toBe('test@example.com');
    });

    test('logout removes data from localStorage and resets state', async () => {
        localStorage.setItem('token', 'fake-jwt-token');
        localStorage.setItem('user', JSON.stringify({ username: 'testuser' }));

        const { result } = renderHook(() => useAuth(), { wrapper });

        act(() => {
            result.current.logout();
        });

        expect(localStorage.getItem('token')).toBeNull();
        expect(localStorage.getItem('user')).toBeNull();
        expect(result.current.user).toBeNull();
    });
});