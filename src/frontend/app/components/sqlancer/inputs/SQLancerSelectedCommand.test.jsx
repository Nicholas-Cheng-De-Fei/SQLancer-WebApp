import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SQLancerSelectedCommand from './SQLancerSelectedCommand'; // Adjust the import based on your file structure

describe('SQLancerSelectedCommand', () => {
    it('renders the database name and options correctly', () => {
        const commandOptions = {
            dbms: 'PostgreSQL',
            globalOptions: {
                option1: 'value1',
                option2: 'value2',
            },
            dbmsOptions: {
                dbmsOption1: 'dbmsValue1',
                dbmsOption2: 'dbmsValue2',
            },
        };

        render(<SQLancerSelectedCommand commandOptions={commandOptions} />);

        expect(screen.getByText('Database')).toBeInTheDocument();
        expect(screen.getByText('PostgreSQL')).toBeInTheDocument();

        expect(screen.getByText('option1')).toBeInTheDocument();
        expect(screen.getByText('value1')).toBeInTheDocument();
        expect(screen.getByText('option2')).toBeInTheDocument();
        expect(screen.getByText('value2')).toBeInTheDocument();

        expect(screen.getByText('dbmsOption1')).toBeInTheDocument();
        expect(screen.getByText('dbmsValue1')).toBeInTheDocument();
        expect(screen.getByText('dbmsOption2')).toBeInTheDocument();
        expect(screen.getByText('dbmsValue2')).toBeInTheDocument();
    });
});
