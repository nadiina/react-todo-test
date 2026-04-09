import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import api from '../api/axios.js';
import Todo from "../pages/Todo.jsx";

jest.mock('../api/axios.js');

describe('Todo Component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('shows loading state and then renders tasks', async () => {
        const mockTasks = [
            { id: 1, title: 'Test Task 1', is_completed: false },
            { id: 2, title: 'Test Task 2', is_completed: true }
        ];
        api.get.mockResolvedValueOnce({ data: mockTasks });

        render(<Todo />);

        expect(screen.getByText(/Завантаження завдань.../i)).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText('Test Task 1')).toBeInTheDocument();
            expect(screen.getByText('Test Task 2')).toBeInTheDocument();
        });
    });

    test('shows empty state message when there are no tasks', async () => {
        api.get.mockResolvedValueOnce({ data: [] });

        render(<Todo />);

        await waitFor(() => {
            expect(screen.getByText(/У вас немає завдань/i)).toBeInTheDocument();
        });
    });

    test('adds a new task on form submit', async () => {
        api.get.mockResolvedValueOnce({ data: [] });

        render(<Todo />);

        await waitFor(() => {
            expect(screen.queryByText(/Завантаження завдань.../i)).not.toBeInTheDocument();
        });

        const input = screen.getByPlaceholderText(/Що плануєте зробити\?/i);
        const button = screen.getByRole('button', { name: /Додати/i });

        // Type the new task and submit
        fireEvent.change(input, { target: { value: 'New awesome task' } });
        fireEvent.click(button);

        expect(screen.getByText('New awesome task')).toBeInTheDocument();
        expect(input.value).toBe('');
    });

    test('toggles task status on click', async () => {
        const mockTasks = [{ id: 1, title: 'Task to toggle', is_completed: false }];
        api.get.mockResolvedValueOnce({ data: mockTasks });

        render(<Todo />);

        await waitFor(() => {
            expect(screen.getByText('Task to toggle')).toBeInTheDocument();
        });

        const taskText = screen.getByText('Task to toggle');

        fireEvent.click(taskText);

        expect(taskText).toHaveClass('line-through');
    });
});