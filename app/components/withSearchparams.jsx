import * as React from 'react';
import { useSearchParams } from 'react-router-dom';

export function withSearchParams (Component) {
    return function WithParams(props) {
        const  [searchParams]  = useSearchParams();
        return (
            <Component {...props} router={{ searchParams }}/>
        )
    }
}