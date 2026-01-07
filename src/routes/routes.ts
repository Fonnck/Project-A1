import { lazy } from "react";
import type { Route } from "../lazy-module/interfaces";

const Lazy1 = lazy(() => import(/* webpackChunkName: "LazyPage1" */"../lazy-module/pages/LazyPage1"));
const Lazy2 = lazy(() => import(/* webpackChunkName: "LazyPage2" */"../lazy-module/pages/LazyPage2"));
const Lazy3 = lazy(() => import(/* webpackChunkName: "LazyPage3" */"../lazy-module/pages/LazyPage3"));

export const routes: Route[] = [
    {
        path: '/lazy-page1',
        element: 'LazyPage1',
        component: Lazy1,
        name: 'LazyPage 1'
    },
    {
        path: '/lazy-page2',
        element: 'LazyPage2',
        component: Lazy2,
        name: 'LazyPage 2'
    },
    {
        path: '/lazy-page3',
        element: 'LazyPage3',
        component: Lazy3,
        name: 'LazyPage 3'
    }
]