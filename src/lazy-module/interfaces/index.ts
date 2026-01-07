import type { JSX, LazyExoticComponent } from "react";

export type JSXElement = () => JSX.Element;
export interface Route {
    to: string;
    path: string;
    component: LazyExoticComponent<JSXElement> | JSXElement;
    name: string;
}