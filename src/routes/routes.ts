import type { Route } from "../lazy-module/interfaces";
import { LazyPage1, LazyPage2, LazyPage3 } from "../lazy-module/pages";

export const routes: Route[] = [
    {
        path: '/lazy-page1',
        element: 'LazyPage1',
        component: LazyPage1,
        name: 'LazyPage 1'
    },
    {
        path: '/lazy-page2',
        element: 'LazyPage2',
        component: LazyPage2,
        name: 'LazyPage 2'
    },
    {
        path: '/lazy-page3',
        element: 'LazyPage3',
        component: LazyPage3,
        name: 'LazyPage 3'
    }
]