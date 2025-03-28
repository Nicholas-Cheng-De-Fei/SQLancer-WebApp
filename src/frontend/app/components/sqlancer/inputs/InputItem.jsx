import React from 'react';
import {Chip, FormControl, FormLabel, Input, Tooltip} from "@mui/joy";

const InputItem = ({type, option, message, defaultValue, changeOptions}) => {

    const setOptions = (value) => changeOptions(option, value)

    const getInputTypeItem = () => {
        if (type === "number") {
            return <NumberInputItem defaultValue={defaultValue} setOptions={setOptions}/>
        } else if (type === "boolean") {
            return <BooleanInputItem defaultValue={defaultValue} setOptions={setOptions}/>
        } else {
            return <StringInputItem defaultValue={defaultValue} setOptions={setOptions}/>
        }
    }

    return (
            <Tooltip title={message} placement="top">
                <span>
                    <FormControl
                    orientation={"horizontal"}
                    sx={{margin:"5px"}}
                    >
                        <FormLabel>
                            <Chip variant={"solid"}>
                                {option}
                            </Chip>
                        </FormLabel>
                        {getInputTypeItem()}
                    </FormControl>
                </span>
            </Tooltip>
    );
}

const NumberInputItem = ({defaultValue, setOptions}) => {
    return (
        <Input
            onChange={(event) => setOptions(event.target.value)}
            color="neutral"
            type="number"
            placeholder={defaultValue ? defaultValue : undefined}
            size={"sm"}
            variant="plain"
            sx={{
                width: "40%",
                '--Input-focusedThickness': '0',
            }}
        />
    );
}

const StringInputItem = ({defaultValue, setOptions}) => {
    return (
        <Input
            onChange={(event) => setOptions(event.target.value)}
            color="neutral"
            type="text"
            placeholder={defaultValue}
            size={"sm"}
            variant="plain"
            sx={{
                '--Input-focusedThickness': '0',
            }}
        />
    );
}

const BooleanInputItem = ({defaultValue, setOptions}) => {
    return (
        <Input
            onChange={(event) => setOptions(event.target.checked)}
            color="neutral"
            type="checkbox"
            placeholder={defaultValue.toString()}
            variant="plain"
            sx={{
                '--Input-focusedThickness': '0',
            }}
        />
    );
}

export default InputItem;