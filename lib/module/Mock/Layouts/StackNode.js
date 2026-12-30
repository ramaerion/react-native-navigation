"use strict";

import ParentNode from "./ParentNode.js";
export default class StackNode extends ParentNode {
  constructor(layout, parentNode) {
    super(layout, 'Stack', parentNode);
  }
  getVisibleLayout() {
    return this.children[this.children.length - 1].getVisibleLayout();
  }
}
//# sourceMappingURL=StackNode.js.map