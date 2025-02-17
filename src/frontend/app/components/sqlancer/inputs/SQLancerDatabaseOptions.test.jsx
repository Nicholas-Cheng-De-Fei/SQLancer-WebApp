import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SQLancerDatabaseOptions from './SQLancerDatabaseOptions'; // Adjust the import based on your file structure
import options from 'data/options/dbmsOptions.json';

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

describe('SQLancerDatabaseOptions', () => {
    it('renders the options for the selected DBMS', () => {
        const changeOptions = vi.fn();

        render(<SQLancerDatabaseOptions dbms="citus" changeOptions={changeOptions} />);
        expect(screen.getByText('bulk-insert')).toBeInTheDocument();
        expect(screen.getByText('oracle')).toBeInTheDocument();
        expect(screen.getByText('test-collations')).toBeInTheDocument();
    });

    it('calls changeOptions when input value changes', async () => {
        const changeOptions = vi.fn();

        render(<SQLancerDatabaseOptions dbms="clickhouse" changeOptions={changeOptions} />);

        const hostInput = screen.getByPlaceholderText('[TLPWhere]');
        fireEvent.change(hostInput, { target: { value: "tests" } });

        expect(changeOptions).toHaveBeenCalledWith('oracle', 'tests'); // Adjust based on your InputItem implementation
    });
});
