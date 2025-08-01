import {
  Vt
} from "/build/_shared/chunk-56VIDEML.js";
import {
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
  useSearchParams
} from "/build/_shared/chunk-F2AEBGF6.js";
import {
  require_jsx_dev_runtime
} from "/build/_shared/chunk-XGOTYLZ5.js";
import {
  createHotContext
} from "/build/_shared/chunk-KCIVSLTO.js";
import "/build/_shared/chunk-UWV35TSL.js";
import "/build/_shared/chunk-U4FRFQSK.js";
import {
  require_react
} from "/build/_shared/chunk-7M6SC7J5.js";
import {
  __commonJS,
  __toESM
} from "/build/_shared/chunk-PNG5AS42.js";

// empty-module:@remix-run/node
var require_node = __commonJS({
  "empty-module:@remix-run/node"(exports, module) {
    module.exports = {};
  }
});

// app/routes/_index.tsx
var import_node = __toESM(require_node());
var import_react6 = __toESM(require_react());

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var import_react2 = __toESM(require_react());

// node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};

// node_modules/lucide-react/dist/esm/Icon.js
var import_react = __toESM(require_react());

// node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/lucide-react/dist/esm/Icon.js
var Icon = (0, import_react.forwardRef)(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => (0, import_react.createElement)(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = (0, import_react2.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};

// node_modules/lucide-react/dist/esm/icons/check.js
var __iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
var Check = createLucideIcon("check", __iconNode);

// node_modules/lucide-react/dist/esm/icons/pencil.js
var __iconNode2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
var Pencil = createLucideIcon("pencil", __iconNode2);

// node_modules/lucide-react/dist/esm/icons/trash-2.js
var __iconNode3 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
var Trash2 = createLucideIcon("trash-2", __iconNode3);

// node_modules/lucide-react/dist/esm/icons/x.js
var __iconNode4 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
var X = createLucideIcon("x", __iconNode4);

// app/components/TodoItem.tsx
var import_react4 = __toESM(require_react());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, '"app\\\\components\\\\TodoItem.tsx"' + id);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
var prevRefreshReg;
var prevRefreshSig;
var _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app\\components\\TodoItem.tsx"
  );
  import.meta.hot.lastModified = "1753178471593.597";
}
function TodoItem({
  id,
  title,
  completed
}) {
  _s();
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";
  const [editing, setEditing] = (0, import_react4.useState)(false);
  const [editTitle, setEditTitle] = (0, import_react4.useState)(title);
  const inputRef = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    if (editing)
      inputRef.current?.focus();
  }, [editing]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { className: "flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition p-4 rounded border", children: editing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "flex items-center gap-3 flex-1", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "id", value: id }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 41,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "intent", value: "edit" }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 42,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { ref: inputRef, type: "text", name: "title", value: editTitle, onChange: (e) => setEditTitle(e.target.value), className: "flex-1 p-2 border rounded" }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 43,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "submit", disabled: isSubmitting, className: "text-green-500 hover:text-green-700", title: "Save", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { size: 20 }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 45,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 44,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "button", onClick: () => {
      setEditing(false);
      setEditTitle(title);
    }, className: "text-gray-400 hover:text-gray-600", title: "Cancel", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { size: 20 }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 51,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 47,
      columnNumber: 11
    }, this)
  ] }, void 0, true, {
    fileName: "app/components/TodoItem.tsx",
    lineNumber: 40,
    columnNumber: 18
  }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "flex items-center gap-3 flex-1", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "id", value: id }, void 0, false, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 55,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "submit", name: "intent", value: "toggle", className: "text-xl focus:outline-none", title: "Toggle complete", children: completed ? "\u2705" : "\u2B1C" }, void 0, false, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 56,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `text-lg ${completed ? "line-through text-gray-400" : "text-gray-800"}`, children: title }, void 0, false, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 59,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 54,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { onClick: () => setEditing(true), className: "text-blue-500 hover:text-blue-700", title: "Edit", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pencil, { size: 20 }, void 0, false, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 66,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 65,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "id", value: id }, void 0, false, {
          fileName: "app/components/TodoItem.tsx",
          lineNumber: 70,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "submit", name: "intent", value: "delete", className: "text-red-500 hover:text-red-700 transition", "aria-label": "Delete todo", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trash2, { size: 20 }, void 0, false, {
          fileName: "app/components/TodoItem.tsx",
          lineNumber: 72,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "app/components/TodoItem.tsx",
          lineNumber: 71,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "app/components/TodoItem.tsx",
        lineNumber: 69,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "app/components/TodoItem.tsx",
      lineNumber: 64,
      columnNumber: 11
    }, this)
  ] }, void 0, true, {
    fileName: "app/components/TodoItem.tsx",
    lineNumber: 53,
    columnNumber: 19
  }, this) }, void 0, false, {
    fileName: "app/components/TodoItem.tsx",
    lineNumber: 39,
    columnNumber: 10
  }, this);
}
_s(TodoItem, "Dq3Z4YS80UBAKM0SBCmuBG2mh9Y=", false, function() {
  return [useNavigation];
});
_c = TodoItem;
var _c;
$RefreshReg$(_c, "TodoItem");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/utils/api.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app\\utils\\api.ts"
  );
  import.meta.hot.lastModified = "1753187720463.8235";
}

// app/routes/_index.tsx
var import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime());
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, '"app\\\\routes\\\\_index.tsx"' + id);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
var prevRefreshReg;
var prevRefreshSig;
var _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app\\routes\\_index.tsx"
  );
  import.meta.hot.lastModified = "1753189955648.9626";
}
function Index() {
  _s2();
  const todos = useLoaderData();
  const navigation = useNavigation();
  const actionData = useActionData();
  const [title, setTitle] = (0, import_react6.useState)("");
  const [searchParams, setSearchParams] = useSearchParams();
  (0, import_react6.useEffect)(() => {
    if (navigation.state === "idle") {
      setTitle("");
    }
  }, [navigation.state]);
  (0, import_react6.useEffect)(() => {
    const toastMessage = searchParams.get("toast");
    if (toastMessage) {
      const toastOptions = {
        duration: 3e3,
        style: {},
        icon: ""
      };
      switch (toastMessage) {
        case "Todo added":
          toastOptions.icon = "\u{1F60D}";
          toastOptions.style = {
            backgroundColor: "#ecfdf5",
            color: "#064e3b"
          };
          break;
        case "Todo updated":
          toastOptions.icon = "\u270F\uFE0F";
          toastOptions.style = {
            backgroundColor: "#fef3c7",
            color: "#92400e"
          };
          break;
        case "Todo deleted":
          toastOptions.icon = "\u274C";
          toastOptions.style = {
            backgroundColor: "#fee2e2",
            color: "#991b1b"
          };
          break;
        case "Todo status updated":
          toastOptions.icon = "\u2705";
          toastOptions.style = {
            backgroundColor: "#dbeafe",
            color: "#1e40af"
          };
          break;
        default:
          toastOptions.icon = "\u2139\uFE0F";
          toastOptions.style = {
            backgroundColor: "#ecfdf5",
            color: "#064e3b"
          };
          break;
      }
      Vt.success(toastMessage, toastOptions);
      searchParams.delete("toast");
      setSearchParams(searchParams, {
        replace: true
      });
    }
  }, [searchParams, setSearchParams]);
  (0, import_react6.useEffect)(() => {
    if (actionData?.error) {
      Vt.error(actionData.error, {
        icon: "\u26A0\uFE0F",
        duration: 3e3,
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b"
        }
      });
    }
  }, [actionData]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("h1", { className: "text-3xl font-bold mb-4 text-center", children: "\u{1F4DD} Remix Todo App" }, void 0, false, {
      fileName: "app/routes/_index.tsx",
      lineNumber: 179,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Form, { method: "post", className: "flex gap-2 mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("input", { type: "text", name: "title", value: title, onChange: (e) => setTitle(e.target.value), className: "flex-1 p-3 rounded border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all", placeholder: "What needs to be done?" }, void 0, false, {
        fileName: "app/routes/_index.tsx",
        lineNumber: 182,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("button", { type: "submit", name: "intent", value: "add", className: "bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition", children: "Add" }, void 0, false, {
        fileName: "app/routes/_index.tsx",
        lineNumber: 183,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/_index.tsx",
      lineNumber: 181,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("ul", { className: "space-y-3 max-h-[650px] overflow-y-auto pr-2", children: todos.map((todo) => /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(TodoItem, { ...todo }, todo.id, false, {
      fileName: "app/routes/_index.tsx",
      lineNumber: 189,
      columnNumber: 28
    }, this)) }, void 0, false, {
      fileName: "app/routes/_index.tsx",
      lineNumber: 188,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/_index.tsx",
    lineNumber: 178,
    columnNumber: 10
  }, this);
}
_s2(Index, "KB0QscdgYVW0GEp/UjrQBdD2ae8=", false, function() {
  return [useLoaderData, useNavigation, useActionData, useSearchParams];
});
_c2 = Index;
var _c2;
$RefreshReg$(_c2, "Index");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export {
  Index as default
};
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pencil.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=/build/routes/_index-DV3MOQG6.js.map
