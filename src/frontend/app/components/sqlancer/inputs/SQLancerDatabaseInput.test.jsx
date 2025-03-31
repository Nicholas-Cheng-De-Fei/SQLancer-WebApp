import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SQLancerDatabaseInput from './SQLancerDatabaseInput';

// Mock data for options
vi.mock("data/options/dbmsOptions.json", () => ({
    default: {
        "citus": {
            "description": "PostgreSQL",
            "default_port": 5432,
            "default_host": "localhost",
            "options": {
                "bulk-insert": {
                    "message": "Specifies whether INSERT statements should be issued in bulk",
                    "default": false
                },
                "citusoracle": {
                    "message": "Specifies which test oracle should be used for Citus extension to PostgreSQL",
                    "default": "[QUERY_PARTITIONING]"
                },
                "connection-url": {
                    "message": "Specifies the URL for connecting to the PostgreSQL server",
                    "default": "postgresql://localhost:5432/test"
                },
                "extensions": {
                    "message": "Specifies a comma-separated list of extension names to be created in each test database",
                    "default": ""
                },
                "oracle": {
                    "message": "Specifies which test oracle should be used for PostgreSQL",
                    "default": "[QUERY_PARTITIONING]"
                },
                "repartition": {
                    "message": "Specifies whether repartition joins should be allowed",
                    "default": true
                },
                "test-collations": {
                    "message": "Specifies whether to test different collations",
                    "default": true
                }
            },
            "usage": "citus [options]"
        },
        "clickhouse": {
            "description": "ClickHouse",
            "default_port": 8123,
            "default_host": "localhost",
            "options": {
                "analyzer": {
                    "message": "Enable analyzer in ClickHouse",
                    "default": true
                },
                "oracle": {
                    "message": "",
                    "default": "[TLPWhere]"
                },
                "test-joins": {
                    "message": "Allow the generation of JOIN clauses",
                    "default": true
                }
            },
            "usage": "clickhouse [options]"
        },
    }
}));

vi.mock("@/app/contexts/testOptionsContext", () => ({
    useTestOptions: () => ({
        commandOptions: {
            dbms: "citus",
            dbmsOptions: { port: "5432", host: "localhost" },
        },
        setCommandOptions: vi.fn(),
        resetOptions: vi.fn(),
    }),
}));


describe('SQLancerDatabaseInput', () => {
    it('renders with initial state', () => {
        const setDbmsInMain = vi.fn();
        const changeOptions = vi.fn();

        render(
                <SQLancerDatabaseInput setDbmsInMain={setDbmsInMain} changeOptions={changeOptions} />
        );
//changeOptions={changeOptions} />
        expect(screen.getByDisplayValue('citus')).toBeInTheDocument();
        expect(screen.getByDisplayValue('localhost')).toBeInTheDocument();
        expect(screen.getByDisplayValue('5432')).toBeInTheDocument();
    });

    it('updates dbms selection and corresponding options', () => {
        const setDbmsInMain = vi.fn();
        const changeOptions = vi.fn();

        render(<SQLancerDatabaseInput setDbmsInMain={setDbmsInMain} changeOptions={changeOptions} />);

        // const select = screen.getByRole('combobox');
        // fireEvent.change(select, { target: { value: "clickhouse" } });

        const selectButton = screen.getByRole('combobox');
        fireEvent.click(selectButton);

        // Select the option "dbms1" (or any other available option in your mock)
        const option = screen.getByText('clickhouse');
        fireEvent.click(option);

        expect(screen.getByDisplayValue('localhost')).toBeInTheDocument();
        expect(screen.getByDisplayValue('5432')).toBeInTheDocument();
    });
    //
    // it('calls changeOptions with host value on input change', () => {
    //     const setDbmsInMain = vi.fn();
    //     const changeOptions = vi.fn();
    //
    //     render(<SQLancerDatabaseInput setDbmsInMain={setDbmsInMain} changeOptions={changeOptions} />);
    //
    //     const hostInput = screen.getByDisplayValue('localhost');
    //     fireEvent.change(hostInput, { target: { value: 'newhost.com' } });
    //
    //     expect(changeOptions).toHaveBeenCalledWith('host', 'newhost.com');
    // });
    //
    // it('calls changeOptions with port value on input change', () => {
    //     const setDbmsInMain = vi.fn();
    //     const changeOptions = vi.fn();
    //
    //     render(<SQLancerDatabaseInput setDbmsInMain={setDbmsInMain} changeOptions={changeOptions} />);
    //
    //     const portInput = screen.getByDisplayValue('5432');
    //     fireEvent.change(portInput, { target: { value: '4000' } });
    //
    //     expect(changeOptions).toHaveBeenCalledWith('port', '4000');
    // });
});
