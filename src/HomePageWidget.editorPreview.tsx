import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";
import { HomePageWidgetPreviewProps } from "../typings/HomePageWidgetProps";

export function preview({ sampleText }: HomePageWidgetPreviewProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText} />;
}

export function getPreviewCss(): string {
    return require("./ui/HomePageWidget.css");
}
