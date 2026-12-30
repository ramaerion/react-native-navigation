"use strict";

import { NavigationDelegate } from "./NavigationDelegate.js";
const navigationDelegate = new NavigationDelegate();
export const Navigation = navigationDelegate;
export * from "./components/Modal.js";
export * from "./events/EventsRegistry.js";
export * from "./adapters/Constants.js";
export * from "./interfaces/ComponentEvents.js";
export * from "./interfaces/Events.js";
export * from "./interfaces/EventSubscription.js";
export * from "./interfaces/Layout.js";
export * from "./interfaces/Options.js";
export * from "./interfaces/NavigationComponent.js";
export * from "./interfaces/NavigationComponentProps.js";
export * from "./interfaces/NavigationComponentListener.js";
export * from "./interfaces/NavigationFunctionComponent.js";
export * from "./interfaces/CommandName.js";
export * from "./interfaces/Processors.js";
export * from "./interfaces/ProcessorSubscription.js";
export * from "./linking/types.js";
//# sourceMappingURL=index.js.map