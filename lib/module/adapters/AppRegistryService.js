"use strict";

import { AppRegistry } from 'react-native';
export class AppRegistryService {
  registerComponent(appKey, getComponentFunc) {
    AppRegistry.registerComponent(appKey, getComponentFunc);
  }
}
//# sourceMappingURL=AppRegistryService.js.map