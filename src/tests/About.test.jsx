import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import About from "../pages/About.jsx";

describe('About Component', () => {
    test('renders the About component correctly', () => {
        render(<About />);

        expect(screen.getByRole('heading', { name: 'Smart To-Do Client' })).toBeInTheDocument();
        expect(screen.getByText('Сучасний веб-додаток для організації вашого часу.')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Керування завданнями' })).toBeInTheDocument();
        expect(screen.getByText(/Створюйте нові задачі, відстежуйте їх статус виконання/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Безпечний доступ' })).toBeInTheDocument();
        expect(screen.getByText(/Повноцінна система реєстрації та авторизації/i)).toBeInTheDocument();
    });
});