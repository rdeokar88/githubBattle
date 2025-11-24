import * as React from 'react';
import Hover from './Hover';

const container = {
    "display": "flex",
    "position": "relative"
}
export default class Tooltip extends React.Component {
    render() {
        const { children, element } = this.props;

        return (
            <Hover>
                {
                    (hovering) => {
                        return (
                            <div style={container}>
                                {hovering && element}
                                {children}
                            </div>
                        )
                    }
                }
            </Hover>
        )

    }
}