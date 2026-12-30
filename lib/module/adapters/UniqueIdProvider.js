"use strict";

import uniqueId from 'lodash/uniqueId';
export class UniqueIdProvider {
  generate(prefix) {
    return uniqueId(prefix);
  }
}
//# sourceMappingURL=UniqueIdProvider.js.map