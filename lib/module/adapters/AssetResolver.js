"use strict";

import { Image } from 'react-native';
export class AssetService {
  resolveFromRequire(value) {
    return Image.resolveAssetSource(value);
  }
}
//# sourceMappingURL=AssetResolver.js.map