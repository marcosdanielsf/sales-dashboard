(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/sales-dashboard/sales-dashboard/lib/supabase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/@supabase/supabase-js/dist/module/index.js [app-client] (ecmascript) <locals>");
;
const supabaseUrl = __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const createStub = ()=>({
        from: ()=>({
                select: ()=>({
                        single: async ()=>({
                                data: null,
                                error: null
                            })
                    })
            })
    });
const supabase = supabaseUrl && supabaseAnonKey ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey) : createStub();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/lucide-react/dist/esm/icons/house.js [app-client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/lucide-react/dist/esm/icons/award.js [app-client] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const navItems = [
    {
        id: 'home',
        label: 'Home',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"],
        href: '/'
    },
    {
        id: 'usuarios',
        label: 'Usuários',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        href: '/usuarios'
    },
    {
        id: 'evolucao',
        label: 'Evolução',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"],
        href: '/evolucao'
    },
    {
        id: 'ranking-motivados',
        label: 'Ranking Motivados',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
        href: '/ranking-motivados'
    },
    {
        id: 'ranking-clientes',
        label: 'Ranking Clientes',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"],
        href: '/ranking-clientes'
    }
];
function Sidebar() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "67b8ab75d895d0c2ee4db74d1eb33d80cc7f25d8f8478f30c8f4c8e56d5306b0") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "67b8ab75d895d0c2ee4db74d1eb33d80cc7f25d8f8478f30c8f4c8e56d5306b0";
    }
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            width: "230px",
            backgroundColor: "var(--bg-sidebar)",
            borderRight: "1px solid var(--border-color)"
        };
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6 border-b border-gray-800",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-white font-bold text-lg",
                            children: "M"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 63,
                            columnNumber: 218
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                        lineNumber: 63,
                        columnNumber: 97
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-white font-bold text-lg",
                                children: "MOTTIVME"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                                lineNumber: 63,
                                columnNumber: 284
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-400 text-xs",
                                children: "Sales Dashboard"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                                lineNumber: 63,
                                columnNumber: 342
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                        lineNumber: 63,
                        columnNumber: 279
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                lineNumber: 63,
                columnNumber: 56
            }, this)
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== pathname) {
        t2 = navItems.map({
            "Sidebar[navItems.map()]": (item)=>{
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: item.href,
                    className: `
                w-full flex items-center gap-3 px-4 py-2.5 rounded-lg mb-1 transition-all
                ${isActive ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}
              `,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 77,
                            columnNumber: 18
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm font-medium",
                            children: item.label
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 77,
                            columnNumber: 46
                        }, this)
                    ]
                }, item.id, true, {
                    fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                    lineNumber: 74,
                    columnNumber: 16
                }, this);
            }
        }["Sidebar[navItems.map()]"]);
        $[3] = pathname;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "py-4 px-3 border-b border-gray-800",
            children: t2
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 87,
            columnNumber: 10
        }, this);
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-gray-500 text-xs font-semibold mb-3 px-2",
            children: "FILTROS"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 95,
            columnNumber: 10
        }, this);
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-gray-400 text-xs mb-2 block px-2",
            children: "Ano"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    className: "w-full bg-gray-800 text-white text-sm rounded px-3 py-2 border border-gray-700 focus:border-blue-500 focus:outline-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "2024"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 109,
                            columnNumber: 176
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "2023"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 109,
                            columnNumber: 197
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                    lineNumber: 109,
                    columnNumber: 36
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-gray-400 text-xs mb-2 block px-2",
            children: "Mês/Dia"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 116,
            columnNumber: 10
        }, this);
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4",
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    className: "w-full bg-gray-800 text-white text-sm rounded px-3 py-2 border border-gray-700 focus:border-blue-500 focus:outline-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "Todos"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 123,
                            columnNumber: 176
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "Janeiro"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 123,
                            columnNumber: 198
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "Fevereiro"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 123,
                            columnNumber: 222
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: "Março"
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 123,
                            columnNumber: 248
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                    lineNumber: 123,
                    columnNumber: 36
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 123,
            columnNumber: 10
        }, this);
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-gray-400 text-xs mb-2 block px-2",
            children: "Fonte do Lead"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 130,
            columnNumber: 10
        }, this);
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    let t10;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    className: "w-full bg-gray-800 text-white text-sm rounded px-3 py-2 border border-gray-700 focus:border-blue-500 focus:outline-none",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        children: "Todos"
                    }, void 0, false, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                        lineNumber: 137,
                        columnNumber: 177
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                    lineNumber: 137,
                    columnNumber: 37
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 137,
            columnNumber: 11
        }, this);
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-gray-400 text-xs mb-2 block px-2",
            children: "Cliente"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 py-4 px-3 overflow-y-auto",
            children: [
                t4,
                t6,
                t8,
                t10,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4",
                    children: [
                        t11,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            className: "w-full bg-gray-800 text-white text-sm rounded px-3 py-2 border border-gray-700 focus:border-blue-500 focus:outline-none",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                children: "Todos"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                                lineNumber: 151,
                                columnNumber: 245
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                            lineNumber: 151,
                            columnNumber: 105
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                    lineNumber: 151,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 151,
            columnNumber: 11
        }, this);
        $[15] = t12;
    } else {
        t12 = $[15];
    }
    let t13;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 border-t border-gray-800",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-500 text-xs text-center",
                children: [
                    "v1.0.0 | ",
                    new Date().getFullYear()
                ]
            }, void 0, true, {
                fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
                lineNumber: 158,
                columnNumber: 57
            }, this)
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 158,
            columnNumber: 11
        }, this);
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] !== t3) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "fixed left-0 top-0 h-full flex flex-col",
            style: t0,
            children: [
                t1,
                t3,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx",
            lineNumber: 165,
            columnNumber: 11
        }, this);
        $[17] = t3;
        $[18] = t14;
    } else {
        t14 = $[18];
    }
    return t14;
}
_s(Sidebar, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FunnelRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
;
;
function FunnelRow(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(85);
    if ($[0] !== "78b71d6f3cbc3ab8097d12556a5ee50e78d981ba8d6a7d78b97100a15b5a7543") {
        for(let $i = 0; $i < 85; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "78b71d6f3cbc3ab8097d12556a5ee50e78d981ba8d6a7d78b97100a15b5a7543";
    }
    const { label, labelColor: t1, prospec, lead, pctLead, qualif, pctQualif, agend, pctAgend, noshow, pctNoshow, calls, pctCalls, ganho, pctGanho, perdido, txConv } = t0;
    const labelColor = t1 === undefined ? "white" : t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            cyan: "text-cyan-400",
            green: "text-green-400",
            white: "text-white"
        };
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const labelColors = t2;
    const t3 = `text-sm font-bold ${labelColors[labelColor]} flex items-center`;
    let t4;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            width: "120px"
        };
        $[2] = t4;
    } else {
        t4 = $[2];
    }
    let t5;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "ml-1",
            children: "➜"
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 73,
            columnNumber: 10
        }, this);
        $[3] = t5;
    } else {
        t5 = $[3];
    }
    let t6;
    if ($[4] !== label || $[5] !== t3) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            style: t4,
            children: [
                label,
                " ",
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[4] = label;
        $[5] = t3;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    let t7;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            minWidth: "60px"
        };
        $[7] = t7;
    } else {
        t7 = $[7];
    }
    let t8;
    if ($[8] !== prospec) {
        t8 = prospec.toLocaleString();
        $[8] = prospec;
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t7,
            children: t8
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 106,
            columnNumber: 10
        }, this);
        $[10] = t8;
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    let t10;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            minWidth: "60px"
        };
        $[12] = t10;
    } else {
        t10 = $[12];
    }
    let t11;
    if ($[13] !== lead) {
        t11 = lead.toLocaleString();
        $[13] = lead;
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t10,
            children: t11
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        $[15] = t11;
        $[16] = t12;
    } else {
        t12 = $[16];
    }
    let t13;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = {
            minWidth: "45px"
        };
        $[17] = t13;
    } else {
        t13 = $[17];
    }
    let t14;
    if ($[18] !== pctLead) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t13,
            children: [
                pctLead,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 148,
            columnNumber: 11
        }, this);
        $[18] = pctLead;
        $[19] = t14;
    } else {
        t14 = $[19];
    }
    let t15;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = {
            minWidth: "60px"
        };
        $[20] = t15;
    } else {
        t15 = $[20];
    }
    let t16;
    if ($[21] !== qualif) {
        t16 = qualif.toLocaleString();
        $[21] = qualif;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    let t17;
    if ($[23] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-orange-500 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t15,
            children: t16
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[23] = t16;
        $[24] = t17;
    } else {
        t17 = $[24];
    }
    let t18;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = {
            minWidth: "45px"
        };
        $[25] = t18;
    } else {
        t18 = $[25];
    }
    let t19;
    if ($[26] !== pctQualif) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t18,
            children: [
                pctQualif,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 190,
            columnNumber: 11
        }, this);
        $[26] = pctQualif;
        $[27] = t19;
    } else {
        t19 = $[27];
    }
    let t20;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = {
            minWidth: "60px"
        };
        $[28] = t20;
    } else {
        t20 = $[28];
    }
    let t21;
    if ($[29] !== agend) {
        t21 = agend.toLocaleString();
        $[29] = agend;
        $[30] = t21;
    } else {
        t21 = $[30];
    }
    let t22;
    if ($[31] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t20,
            children: t21
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[31] = t21;
        $[32] = t22;
    } else {
        t22 = $[32];
    }
    let t23;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = {
            minWidth: "45px"
        };
        $[33] = t23;
    } else {
        t23 = $[33];
    }
    let t24;
    if ($[34] !== pctAgend) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t23,
            children: [
                pctAgend,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 232,
            columnNumber: 11
        }, this);
        $[34] = pctAgend;
        $[35] = t24;
    } else {
        t24 = $[35];
    }
    let t25;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = {
            minWidth: "60px"
        };
        $[36] = t25;
    } else {
        t25 = $[36];
    }
    let t26;
    if ($[37] !== noshow) {
        t26 = noshow.toLocaleString();
        $[37] = noshow;
        $[38] = t26;
    } else {
        t26 = $[38];
    }
    let t27;
    if ($[39] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-orange-500 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t25,
            children: t26
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 257,
            columnNumber: 11
        }, this);
        $[39] = t26;
        $[40] = t27;
    } else {
        t27 = $[40];
    }
    let t28;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = {
            minWidth: "45px"
        };
        $[41] = t28;
    } else {
        t28 = $[41];
    }
    let t29;
    if ($[42] !== pctNoshow) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t28,
            children: [
                pctNoshow,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 274,
            columnNumber: 11
        }, this);
        $[42] = pctNoshow;
        $[43] = t29;
    } else {
        t29 = $[43];
    }
    let t30;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = {
            minWidth: "60px"
        };
        $[44] = t30;
    } else {
        t30 = $[44];
    }
    let t31;
    if ($[45] !== calls) {
        t31 = calls.toLocaleString();
        $[45] = calls;
        $[46] = t31;
    } else {
        t31 = $[46];
    }
    let t32;
    if ($[47] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t30,
            children: t31
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 299,
            columnNumber: 11
        }, this);
        $[47] = t31;
        $[48] = t32;
    } else {
        t32 = $[48];
    }
    let t33;
    if ($[49] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = {
            minWidth: "45px"
        };
        $[49] = t33;
    } else {
        t33 = $[49];
    }
    let t34;
    if ($[50] !== pctCalls) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t33,
            children: [
                pctCalls,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 316,
            columnNumber: 11
        }, this);
        $[50] = pctCalls;
        $[51] = t34;
    } else {
        t34 = $[51];
    }
    let t35;
    if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = {
            minWidth: "60px"
        };
        $[52] = t35;
    } else {
        t35 = $[52];
    }
    let t36;
    if ($[53] !== ganho) {
        t36 = ganho.toLocaleString();
        $[53] = ganho;
        $[54] = t36;
    } else {
        t36 = $[54];
    }
    let t37;
    if ($[55] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t35,
            children: t36
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 341,
            columnNumber: 11
        }, this);
        $[55] = t36;
        $[56] = t37;
    } else {
        t37 = $[56];
    }
    let t38;
    if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
        t38 = {
            minWidth: "45px"
        };
        $[57] = t38;
    } else {
        t38 = $[57];
    }
    let t39;
    if ($[58] !== pctGanho) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm",
            style: t38,
            children: [
                pctGanho,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 358,
            columnNumber: 11
        }, this);
        $[58] = pctGanho;
        $[59] = t39;
    } else {
        t39 = $[59];
    }
    let t40;
    if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
        t40 = {
            minWidth: "60px"
        };
        $[60] = t40;
    } else {
        t40 = $[60];
    }
    let t41;
    if ($[61] !== perdido) {
        t41 = perdido.toLocaleString();
        $[61] = perdido;
        $[62] = t41;
    } else {
        t41 = $[62];
    }
    let t42;
    if ($[63] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-blue-600 text-white text-center rounded px-3 py-1 text-sm font-bold",
            style: t40,
            children: t41
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 383,
            columnNumber: 11
        }, this);
        $[63] = t41;
        $[64] = t42;
    } else {
        t42 = $[64];
    }
    let t43;
    if ($[65] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = {
            minWidth: "50px"
        };
        $[65] = t43;
    } else {
        t43 = $[65];
    }
    let t44;
    if ($[66] !== txConv) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-white text-center text-sm font-bold",
            style: t43,
            children: [
                txConv,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 400,
            columnNumber: 11
        }, this);
        $[66] = txConv;
        $[67] = t44;
    } else {
        t44 = $[67];
    }
    let t45;
    if ($[68] !== t12 || $[69] !== t14 || $[70] !== t17 || $[71] !== t19 || $[72] !== t22 || $[73] !== t24 || $[74] !== t27 || $[75] !== t29 || $[76] !== t32 || $[77] !== t34 || $[78] !== t37 || $[79] !== t39 || $[80] !== t42 || $[81] !== t44 || $[82] !== t6 || $[83] !== t9) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 mb-2",
            children: [
                t6,
                t9,
                t12,
                t14,
                t17,
                t19,
                t22,
                t24,
                t27,
                t29,
                t32,
                t34,
                t37,
                t39,
                t42,
                t44
            ]
        }, void 0, true, {
            fileName: "[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx",
            lineNumber: 408,
            columnNumber: 11
        }, this);
        $[68] = t12;
        $[69] = t14;
        $[70] = t17;
        $[71] = t19;
        $[72] = t22;
        $[73] = t24;
        $[74] = t27;
        $[75] = t29;
        $[76] = t32;
        $[77] = t34;
        $[78] = t37;
        $[79] = t39;
        $[80] = t42;
        $[81] = t44;
        $[82] = t6;
        $[83] = t9;
        $[84] = t45;
    } else {
        t45 = $[84];
    }
    return t45;
}
_c = FunnelRow;
var _c;
__turbopack_context__.k.register(_c, "FunnelRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UsuariosPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/sales-dashboard/lib/supabase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/sales-dashboard/components/Sidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$FunnelRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sales-dashboard/sales-dashboard/components/FunnelRow.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function UsuariosPage() {
    _s();
    const [clientes, setClientes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [metrics, setMetrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UsuariosPage.useEffect": ()=>{
            fetchData();
        }
    }["UsuariosPage.useEffect"], []);
    const fetchData = async ()=>{
        try {
            // Buscar métricas gerais
            const { data: metricsData, error: metricsError } = await __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('powerbi_dashboard_metrics').select('*').single();
            if (!metricsError) {
                setMetrics(metricsData);
            }
            // Mock data para clientes - será substituído por query real
            const mockClientes = [
                {
                    cliente: 'Andre Rosa',
                    invTraf: 3600,
                    invBpo: 1800,
                    ativados: 955,
                    txSql: '83%',
                    leadQualif: 796,
                    txAgd: '36%',
                    leadsAgend: 288,
                    calls: 60
                },
                {
                    cliente: 'Taci e Marcos',
                    invTraf: 3950,
                    invBpo: 3000,
                    ativados: 538,
                    txSql: '73%',
                    leadQualif: 395,
                    txAgd: '34%',
                    leadsAgend: 136,
                    calls: 73
                },
                {
                    cliente: 'Aline Morais',
                    invTraf: 3600,
                    invBpo: 1800,
                    ativados: 865,
                    txSql: '83%',
                    leadQualif: 714,
                    txAgd: '17%',
                    leadsAgend: 124,
                    calls: 4
                },
                {
                    cliente: 'Fernanda Lappe',
                    invTraf: 1600,
                    invBpo: 2400,
                    ativados: 679,
                    txSql: '84%',
                    leadQualif: 572,
                    txAgd: '14%',
                    leadsAgend: 82,
                    calls: 7
                },
                {
                    cliente: 'Gladson Almeida',
                    invTraf: 3000,
                    invBpo: 1695,
                    ativados: 365,
                    txSql: '76%',
                    leadQualif: 276,
                    txAgd: '16%',
                    leadsAgend: 44,
                    calls: 12
                },
                {
                    cliente: 'Matheus Dias',
                    invTraf: 1800,
                    invBpo: 1800,
                    ativados: 298,
                    txSql: '79%',
                    leadQualif: 234,
                    txAgd: '17%',
                    leadsAgend: 40,
                    calls: 3
                },
                {
                    cliente: 'Milton',
                    invTraf: 600,
                    invBpo: 1000,
                    ativados: 147,
                    txSql: '94%',
                    leadQualif: 138,
                    txAgd: '27%',
                    leadsAgend: 37,
                    calls: 12
                },
                {
                    cliente: 'Greg e Ana',
                    invTraf: 3600,
                    invBpo: 1050,
                    ativados: 222,
                    txSql: '59%',
                    leadQualif: 131,
                    txAgd: '18%',
                    leadsAgend: 24,
                    calls: 19
                }
            ];
            setClientes(mockClientes);
            setLoading(false);
        } catch (error) {
            console.error('Erro:', error);
            setLoading(false);
        }
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen items-center justify-center bg-slate-950",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-cyan-400 text-xl",
                children: "Carregando..."
            }, void 0, false, {
                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
            lineNumber: 126,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-screen bg-slate-950",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 ml-[230px] overflow-y-auto p-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-light mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white",
                                children: "Overview"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-cyan-400",
                                children: "Usuários"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-slate-900/50 rounded-xl p-6 border border-slate-800 mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-white text-lg font-semibold mb-4",
                                children: "Resumo Geral"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            width: '120px'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Prospec"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Lead"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Qualif"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Agend"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 164,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 167,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "NoShow"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Calls"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 176,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Ganho"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 182,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '45px'
                                        },
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '60px'
                                        },
                                        children: "Perdido"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-400 text-xs font-semibold uppercase text-center",
                                        style: {
                                            minWidth: '50px'
                                        },
                                        children: "Tx Conv"
                                    }, void 0, false, {
                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$FunnelRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                label: "TRÁFEGO",
                                labelColor: "cyan",
                                prospec: 0,
                                lead: metrics?.leads_traf || 0,
                                pctLead: 86,
                                qualif: metrics?.leads_qualif_traf || 0,
                                pctQualif: metrics?.pct_leads_qualif_traf || 0,
                                agend: metrics?.leads_agend_traf || 0,
                                pctAgend: metrics?.pct_qualif_agend_traf || 0,
                                noshow: metrics?.leads_noshow_traf || 0,
                                pctNoshow: metrics?.pct_agend_noshow_traf || 0,
                                calls: metrics?.calls_traf || 0,
                                pctCalls: metrics?.pct_agend_calls_traf || 0,
                                ganho: metrics?.leads_venda_traf || 0,
                                pctGanho: metrics?.pct_calls_venda_traf || 0,
                                perdido: metrics?.leads_desqualif_traf || 0,
                                txConv: Math.round((metrics?.leads_venda_traf || 0) / (metrics?.leads_traf || 1) * 100)
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$FunnelRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                label: "BPO",
                                labelColor: "green",
                                prospec: 0,
                                lead: metrics?.leads_otb || 0,
                                pctLead: 86,
                                qualif: metrics?.leads_qualif_otb || 0,
                                pctQualif: metrics?.pct_leads_qualif_otb || 0,
                                agend: metrics?.leads_agend_otb || 0,
                                pctAgend: metrics?.pct_qualif_agend_otb || 0,
                                noshow: metrics?.leads_noshow_otb || 0,
                                pctNoshow: 0,
                                calls: metrics?.calls_otb || 0,
                                pctCalls: metrics?.pct_agend_calls_otb || 0,
                                ganho: metrics?.leads_venda_otb || 0,
                                pctGanho: metrics?.pct_calls_venda_otb || 0,
                                perdido: metrics?.leads_desqualif_otb || 0,
                                txConv: Math.round((metrics?.leads_venda_otb || 0) / (metrics?.leads_otb || 1) * 100)
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$sales$2d$dashboard$2f$components$2f$FunnelRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                label: "TOTAL",
                                labelColor: "white",
                                prospec: 0,
                                lead: metrics?.leads_total || 0,
                                pctLead: 86,
                                qualif: metrics?.leads_qualif_total || 0,
                                pctQualif: metrics?.pct_leads_qualif_total || 0,
                                agend: metrics?.leads_agend_total || 0,
                                pctAgend: metrics?.pct_qualif_agend_total || 0,
                                noshow: metrics?.leads_noshow_total || 0,
                                pctNoshow: 0,
                                calls: metrics?.calls_total || 0,
                                pctCalls: metrics?.pct_agend_calls_total || 0,
                                ganho: metrics?.leads_venda_total || 0,
                                pctGanho: metrics?.pct_calls_venda_total || 0,
                                perdido: metrics?.leads_desqualif_total || 0,
                                txConv: metrics?.taxa_conv_total || 0
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 203,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-slate-900/50 rounded-xl p-6 border border-slate-800",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-white text-lg font-semibold mb-4",
                                children: "Métricas Detalhadas por Usuário"
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "overflow-x-auto",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "w-full text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                className: "border-b border-slate-700",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-left text-gray-400 p-2 sticky left-0 bg-slate-900/90",
                                                        children: "Cliente"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 213,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Inv Tráfego"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 214,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Inv BPO"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Ativados"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Tx SQL"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Lead Qualif"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 218,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Tx Agd"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 219,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Leads Agend"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 220,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "text-center text-gray-400 p-2",
                                                        children: "Calls"
                                                    }, void 0, false, {
                                                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                        lineNumber: 221,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                lineNumber: 212,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                            lineNumber: 211,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                            children: clientes.map((cliente, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: "border-b border-slate-800 hover:bg-slate-800/50 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-white font-medium sticky left-0 bg-slate-900/90",
                                                            children: cliente.cliente
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 226,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-green-400",
                                                            children: [
                                                                "R$ ",
                                                                cliente.invTraf.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 227,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-green-400",
                                                            children: [
                                                                "R$ ",
                                                                cliente.invBpo.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 228,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-white",
                                                            children: cliente.ativados
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 229,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-cyan-400",
                                                            children: cliente.txSql
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-blue-400",
                                                            children: cliente.leadQualif
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 231,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-cyan-400",
                                                            children: cliente.txAgd
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 232,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-green-400 font-bold",
                                                            children: cliente.leadsAgend
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 233,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$sales$2d$dashboard$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "p-2 text-center text-white",
                                                            children: cliente.calls
                                                        }, void 0, false, {
                                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                            lineNumber: 234,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, index, true, {
                                                    fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                                    lineNumber: 225,
                                                    columnNumber: 51
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                    lineNumber: 210,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/sales-dashboard/sales-dashboard/app/usuarios/page.tsx",
        lineNumber: 130,
        columnNumber: 10
    }, this);
}
_s(UsuariosPage, "U0xcT+qx9PZdAwSxV9qNOT6ZLpE=");
_c = UsuariosPage;
var _c;
__turbopack_context__.k.register(_c, "UsuariosPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=sales-dashboard_sales-dashboard_4b121e0e._.js.map