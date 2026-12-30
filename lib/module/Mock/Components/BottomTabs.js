"use strict";

import React, { Component } from 'react';
import { LayoutComponent } from "./LayoutComponent.js";
import { connect } from "../connect.js";
import { jsx as _jsx } from "react/jsx-runtime";
export const BottomTabs = connect(class extends Component {
  render() {
    return this.props.layoutNode.children.map(child => {
      return /*#__PURE__*/_jsx(LayoutComponent, {
        layoutNode: child
      }, child.nodeId);
    });
  }
});
//# sourceMappingURL=BottomTabs.js.map