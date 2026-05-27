import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { HomePageWidgetContainerProps } from "../typings/HomePageWidgetProps";

import "./ui/HomePageWidget.css";

export function HomePageWidget({ sampleText }: HomePageWidgetContainerProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText ? sampleText : "World"} />;
}
