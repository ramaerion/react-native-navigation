"use strict";

export default class Node {
  // options: Options;

  constructor(layout, type, parentNode) {
    this.nodeId = layout.id;
    this.data = layout.data;
    // this.options = layout.data.options;
    this.parentNode = parentNode;
    this.type = type;
  }
}
//# sourceMappingURL=Node.js.map