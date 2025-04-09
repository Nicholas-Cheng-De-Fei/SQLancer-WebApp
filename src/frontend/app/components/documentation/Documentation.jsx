import React from 'react';
import { JuiMarkdown, getOverrides } from 'jui-markdown';
import {List, ListItem, Link, Box} from "@mui/joy"
import Image from "next/image"

const UnorderedList = ({children}) => {
    return (<List marker={"circle"}>
        {children}
    </List>)
}

const OrderedList = ({children}) => {
    return (<List component="ol" marker={"decimal"}>
        {children}
    </List>)
}

const CustomImage = ({children, src, title}) => {
    console.log(src)
    return (
            <img
                alt={title}
                src={src}
                style={{
                    margin: "2vh",
                    border: '1px dashed gray',
                    width: "60vw"
                }}
            />
    )
}

const Documentation = ({markdown}) => {
    return (
        <JuiMarkdown
            overrides={{
                ...getOverrides(),
                ol: {
                    component: OrderedList
                },
                ul: {
                    component: UnorderedList
                },
                li: {
                    component: ListItem
                },
                a: {
                    component: Link
                },
                img: {
                    component: CustomImage,
                }
            }}
        >
            {markdown}
        </JuiMarkdown>
    )
};

export default Documentation;