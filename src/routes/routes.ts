import { lazy } from "react";
import type { Route } from "../lazy-module/interfaces";
import { NoLazy } from "../lazy-module/pages/NoLazy";


const LazyLayout = lazy(() => import(/* webpackChunkName: "LazyLayout" */"../lazy-module/layout/LazyLayout"));

export const routes: Route[] = [
    {
        to: '/lazyload/*',
        path: '/lazyload',
        component: LazyLayout,
        name: 'Lazy Dashboard'
    },
    {
        to: '/no-lazy',
        path: 'no-lazy',
        component: NoLazy,
        name: 'No Lazy'
    }
]