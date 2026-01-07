import type { JSX, LazyExoticComponent } from "react";

export type JSXElement = () => JSX.Element;
export interface Route {
    path: string;
    element: string;
    component: LazyExoticComponent<JSXElement> | JSXElement;
    name: string;
}