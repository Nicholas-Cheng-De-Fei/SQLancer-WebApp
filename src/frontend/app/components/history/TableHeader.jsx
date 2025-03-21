'use client'
import React from "react";
import {Select, Option, Autocomplete} from '@mui/joy';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function TableHeader({name, options, setSearchQuery}) {
    return (
        <th>
            <Autocomplete
                variant="plain"
                freeSolo
                placeholder={name}
                options={options}
                onInputChange={(event, newValue) => setSearchQuery(newValue || "")}
                endDecorator={<FilterListIcon/>}
            />
        </th>

    )
}