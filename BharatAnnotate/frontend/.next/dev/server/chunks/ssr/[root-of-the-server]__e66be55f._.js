module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[externals]/react [external] (react, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react", () => require("react"));

module.exports = mod;
}),
"[project]/utils/api.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "getUser",
    ()=>getUser,
    "isLoggedIn",
    ()=>isLoggedIn,
    "logout",
    ()=>logout,
    "saveAuth",
    ()=>saveAuth
]);
/**
 * api.js - Axios API client for VisionForge AI frontend
 * Automatically attaches JWT token from localStorage to all requests.
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$axios$29$__ = __turbopack_context__.i("[externals]/axios [external] (axios, esm_import, [project]/node_modules/axios)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$axios$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$axios$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const API_URL = ("TURBOPACK compile-time value", "http://localhost:8000") || 'http://localhost:8000';
const api = __TURBOPACK__imported__module__$5b$externals$5d2f$axios__$5b$external$5d$__$28$axios$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$axios$29$__["default"].create({
    baseURL: API_URL,
    timeout: 30000
});
// ─── REQUEST INTERCEPTOR: Attach Authorization header ─────────────────────
api.interceptors.request.use((config)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return config;
}, (error)=>Promise.reject(error));
// ─── RESPONSE INTERCEPTOR: Handle 401 (redirect to login) ─────────────────
api.interceptors.response.use((response)=>response, (error)=>{
    if (error.response?.status === 401 && ("TURBOPACK compile-time value", "undefined") !== 'undefined') //TURBOPACK unreachable
    ;
    return Promise.reject(error);
});
const __TURBOPACK__default__export__ = api;
function saveAuth(data) {
    localStorage.setItem('ba_token', data.access_token);
    localStorage.setItem('ba_user', JSON.stringify({
        username: data.username,
        role: data.role
    }));
}
function getUser() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function logout() {
    localStorage.removeItem('ba_token');
    localStorage.removeItem('ba_user');
}
function isLoggedIn() {
    return ("TURBOPACK compile-time value", "undefined") !== 'undefined' && !!localStorage.getItem('ba_token');
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/context/LanguageContext.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "SUPPORTED_LANGS",
    ()=>SUPPORTED_LANGS,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
/**
 * LanguageContext.js - Global multilingual context for VisionForge AI
 * Provides language state and translation helpers to all components.
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$js$2d$cookie__$5b$external$5d$__$28$js$2d$cookie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$js$2d$cookie$29$__ = __turbopack_context__.i("[externals]/js-cookie [external] (js-cookie, esm_import, [project]/node_modules/js-cookie)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/api.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$js$2d$cookie__$5b$external$5d$__$28$js$2d$cookie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$js$2d$cookie$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$js$2d$cookie__$5b$external$5d$__$28$js$2d$cookie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$js$2d$cookie$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])(null);
// Fallback UI strings for offline/loading scenarios
const FALLBACK_UI = {
    app_name: 'VisionForge AI',
    login: 'Login',
    dashboard: 'Dashboard',
    annotate: 'Annotate',
    submit: 'Submit',
    leaderboard: 'Leaderboard',
    points: 'Points',
    badges: 'Badges'
};
const SUPPORTED_LANGS = [
    {
        code: 'en',
        name: 'English',
        native: 'English'
    },
    {
        code: 'hi',
        name: 'Hindi',
        native: 'हिन्दी'
    },
    {
        code: 'mr',
        name: 'Marathi',
        native: 'मराठी'
    },
    {
        code: 'ta',
        name: 'Tamil',
        native: 'தமிழ்'
    },
    {
        code: 'te',
        name: 'Telugu',
        native: 'తెలుగు'
    },
    {
        code: 'kn',
        name: 'Kannada',
        native: 'ಕನ್ನಡ'
    },
    {
        code: 'ml',
        name: 'Malayalam',
        native: 'മലയാളം'
    },
    {
        code: 'bn',
        name: 'Bengali',
        native: 'বাংলা'
    },
    {
        code: 'gu',
        name: 'Gujarati',
        native: 'ગુજરાતી'
    },
    {
        code: 'pa',
        name: 'Punjabi',
        native: 'ਪੰਜਾਬੀ'
    }
];
function LanguageProvider({ children }) {
    // Read persisted language from cookie (default English)
    const [lang, setLangState] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('en');
    const [translations, setTranslations] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const saved = __TURBOPACK__imported__module__$5b$externals$5d2f$js$2d$cookie__$5b$external$5d$__$28$js$2d$cookie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$js$2d$cookie$29$__["default"].get('ba_lang') || 'en';
        setLangState(saved);
        loadTranslations(saved);
    }, []);
    /** Load label translations for selected language from API */ async function loadTranslations(code) {
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$api$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/translations/${code}`);
            setTranslations(res.data.translations || {});
        } catch (e) {
            console.warn('Could not load translations:', e.message);
        }
    }
    /** Change language and persist to cookie */ function setLang(code) {
        setLangState(code);
        __TURBOPACK__imported__module__$5b$externals$5d2f$js$2d$cookie__$5b$external$5d$__$28$js$2d$cookie$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$js$2d$cookie$29$__["default"].set('ba_lang', code, {
            expires: 365
        });
        loadTranslations(code);
    }
    /**
   * Translate an object detection label.
   * Looks up in the fetched translation dictionary first.
   */ function t(label) {
        if (!label) return '';
        const key = label.toLowerCase().replace(/ /g, '_');
        return translations[key] || FALLBACK_UI[key] || label;
    }
    /** Get current language name (native) */ const currentLang = SUPPORTED_LANGS.find((l)=>l.code === lang) || SUPPORTED_LANGS[0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            lang,
            setLang,
            t,
            translations,
            currentLang
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/LanguageContext.js",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
function useLanguage() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be inside LanguageProvider');
    return ctx;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/pages/_app.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
/**
 * _app.js - Next.js App wrapper
 * Wraps all pages with LanguageProvider and global Toaster.
 * Includes error suppression for browser extension conflicts.
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$LanguageContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/LanguageContext.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$hot$2d$toast__$5b$external$5d$__$28$react$2d$hot$2d$toast$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$29$__ = __turbopack_context__.i("[externals]/react-hot-toast [external] (react-hot-toast, esm_import, [project]/node_modules/react-hot-toast)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$LanguageContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$hot$2d$toast__$5b$external$5d$__$28$react$2d$hot$2d$toast$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$context$2f$LanguageContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$hot$2d$toast__$5b$external$5d$__$28$react$2d$hot$2d$toast$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function App({ Component, pageProps }) {
    // Suppress errors from browser extensions (e.g. Grammarly, AI assistants)
    // that inject scripts and cause false React hydration errors
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const originalError = console.error;
        console.error = (...args)=>{
            const msg = typeof args[0] === 'string' ? args[0] : '';
            // Skip React hydration warnings caused by extensions
            if (msg.includes('Hydration') || msg.includes('hydrating') || msg.includes('server-rendered') || msg.includes('did not match') || msg.includes('Extra attributes') || msg.includes('Minified React error #418') || msg.includes('Minified React error #423') || msg.includes('Minified React error #425')) {
                return; // silently suppress
            }
            originalError.apply(console, args);
        };
        // Catch unhandled errors from chrome extensions before the error overlay shows
        const handler = (event)=>{
            if (event.filename?.includes('chrome-extension://') || event.message?.includes('chrome-extension://') || event.error?.stack?.includes('chrome-extension://')) {
                event.stopImmediatePropagation();
                event.preventDefault();
                return true;
            }
        };
        // Catch unhandled rejections from chrome extensions
        const rejectionHandler = (event)=>{
            const reason = event.reason?.stack || event.reason?.message || String(event.reason);
            if (reason.includes('chrome-extension://')) {
                event.stopImmediatePropagation();
                event.preventDefault();
            }
        };
        window.addEventListener('error', handler, true);
        window.addEventListener('unhandledrejection', rejectionHandler, true);
        return ()=>{
            console.error = originalError;
            window.removeEventListener('error', handler, true);
            window.removeEventListener('unhandledrejection', rejectionHandler, true);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$context$2f$LanguageContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["LanguageProvider"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$hot$2d$toast__$5b$external$5d$__$28$react$2d$hot$2d$toast$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$29$__["Toaster"], {
                position: "top-right",
                toastOptions: {
                    style: {
                        background: '#1a1a26',
                        color: '#f1f5f9',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px'
                    },
                    success: {
                        iconTheme: {
                            primary: '#22c55e',
                            secondary: '#0a0a0f'
                        }
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#0a0a0f'
                        }
                    }
                }
            }, void 0, false, {
                fileName: "[project]/pages/_app.js",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {
                ...pageProps
            }, void 0, false, {
                fileName: "[project]/pages/_app.js",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/_app.js",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/js-cookie [external] (js-cookie, esm_import, [project]/node_modules/js-cookie)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("js-cookie-722b91a9b5ee0d90");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/axios [external] (axios, esm_import, [project]/node_modules/axios)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("axios-fc13683ac9a02a51");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/react-hot-toast [external] (react-hot-toast, esm_import, [project]/node_modules/react-hot-toast)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("react-hot-toast-a2f0993ede0a0200");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e66be55f._.js.map