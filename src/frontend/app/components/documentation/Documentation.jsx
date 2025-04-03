import React from 'react';
import { JuiMarkdown, getOverrides } from 'jui-markdown';
import { List, ListItem, Link } from "@mui/joy"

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
                }
            }}
        >
            {markdown}
        </JuiMarkdown>
    )
};

export default Documentation;