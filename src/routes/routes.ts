import React, { lazy } from "react";
import NoLazy from "../01-lazyload/pages/NoLazy";


type JXSComponent = () => React.JSX.Element;

interface Route {
    to: string;
    path: string;
    Component: React.LazyExoticComponent<JXSComponent> | JXSComponent;
    name: string;
}


const LazyLayout = lazy(() => import(/* WebpackChunkName: "LagePage1" */'../01-lazyload/layout/LazyLayout'));


export const routes : Route[] = [

    {
        path: '/lazyload/*',
        to: '/lazyload/',
        Component: LazyLayout,
        name: 'LazyLayout - Dash'
    },

    {
        to: '/no-lazy',
        path: 'no-lazy',
        Component: NoLazy,
        name: 'No Lazy'
    },

 
];