'use strict';

var React = require('react');

function _interopNamespaceDefault(e) {
    var n = Object.create(null);
    if (e) {
        Object.keys(e).forEach(function (k) {
            if (k !== 'default') {
                var d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                    enumerable: true,
                    get: function () { return e[k]; }
                });
            }
        });
    }
    n.default = e;
    return Object.freeze(n);
}

var React__namespace = /*#__PURE__*/_interopNamespaceDefault(React);

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
}

function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

const Add = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z' })));
};

const Menu = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z' })));
};

const Close = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z' })));
};

const Settings = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z' })));
};

const Home = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z' })));
};

const Person = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z' })));
};

const Search = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z' })));
};

const Favorite = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z' })));
};

const Star = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm354-287 126-76 126 77-33-144 111-96-146-13-58-136-58 135-146 13 111 97-33 143ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-350Z' })));
};

const Delete = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z' })));
};

const Edit = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z' })));
};

const Share = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M680-80q-50 0-85-35t-35-85q0-6 3-28L282-392q-16 15-37 23.5t-45 8.5q-50 0-85-35t-35-85q0-50 35-85t85-35q24 0 45 8.5t37 23.5l281-164q-2-7-2.5-13.5T560-760q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35q-24 0-45-8.5T598-672L317-508q2 7 2.5 13.5t.5 14.5q0 8-.5 14.5T317-452l281 164q16-15 37-23.5t45-8.5q50 0 85 35t35 85q0 50-35 85t-85 35Zm0-80q17 0 28.5-11.5T720-200q0-17-11.5-28.5T680-240q-17 0-28.5 11.5T640-200q0 17 11.5 28.5T680-160ZM200-440q17 0 28.5-11.5T240-480q0-17-11.5-28.5T200-520q-17 0-28.5 11.5T160-480q0 17 11.5 28.5T200-440Zm480-280q17 0 28.5-11.5T720-760q0-17-11.5-28.5T680-800q-17 0-28.5 11.5T640-760q0 17 11.5 28.5T680-720Zm0 520ZM200-480Zm480-280Z' })));
};

const Download = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z' })));
};

const Upload = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z' })));
};

const ArrowBack = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z' })));
};

const ArrowForward = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z' })));
};

const ArrowUpward = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z' })));
};

const ArrowDownward = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z' })));
};

const Check = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z' })));
};

const CheckCircle = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z' })));
};

const Error$1 = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z' })));
};

const Warning = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm40-120 440-760 440 760H40Zm138-80h604L480-720 178-200Zm302-40q17 0 28.5-11.5T520-280q0-17-11.5-28.5T480-320q-17 0-28.5 11.5T440-280q0 17 11.5 28.5T480-240Zm-40-120h80v-200h-80v200Zm40-100Z' })));
};

const Info = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z' })));
};

const Notifications = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q80 20 130 84.5T720-560v280h80v80H160Zm320-300Zm0 420q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM320-280h320v-280q0-66-47-113t-113-47q-66 0-113 47t-47 113v280Z' })));
};

const CalendarToday = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z' })));
};

const Schedule = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z' })));
};

const History = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M480-120q-138 0-240.5-91.5T122-440h82q14 104 92.5 172T480-200q117 0 198.5-81.5T760-480q0-117-81.5-198.5T480-760q-69 0-129 32t-101 88h110v80H120v-240h80v94q51-64 124.5-99T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-120Zm112-192L440-464v-216h80v184l128 128-56 56Z' })));
};

const Sync = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M160-160v-80h110l-16-14q-52-46-73-105t-21-119q0-111 66.5-197.5T400-790v84q-72 26-116 88.5T240-478q0 45 17 87.5t53 78.5l10 10v-98h80v240H160Zm400-10v-84q72-26 116-88.5T720-482q0-45-17-87.5T650-648l-10-10v98h-80v-240h240v80H690l16 14q49 49 71.5 106.5T800-482q0 111-66.5 197.5T560-170Z' })));
};

const CloudDownload = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M260-160q-91 0-155.5-63T40-377q0-78 47-139t123-78q17-72 85-137t145-65q33 0 56.5 23.5T520-716v242l64-62 56 56-160 160-160-160 56-56 64 62v-242q-76 14-118 73.5T280-520h-20q-58 0-99 41t-41 99q0 58 41 99t99 41h480q42 0 71-29t29-71q0-42-29-71t-71-29h-60v-80q0-48-22-89.5T600-680v-93q74 35 117 103.5T760-520q69 8 114.5 59.5T920-340q0 75-52.5 127.5T740-160H260Zm220-358Z' })));
};

const Visibility = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z' })));
};

const VisibilityOff = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'm644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z' })));
};

const Lock = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z' })));
};

const LockOpen = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M240-640h360v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85h-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640Zm0 480h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM240-160v-400 400Z' })));
};

const Help = (_a) => {
    var { size = 24, color = 'currentColor', className = '', style } = _a, props = __rest(_a, ["size", "color", "className", "style"]);
    return (React__namespace.createElement('svg', Object.assign({ width: size, height: size, viewBox: '0 -960 960 960', fill: color, className: className, style: style }, props), React__namespace.createElement('path', { d: 'M478-240q21 0 35.5-14.5T528-290q0-21-14.5-35.5T478-340q-21 0-35.5 14.5T428-290q0 21 14.5 35.5T478-240Zm-36-154h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z' })));
};

const Icon = (_a) => {
    var { name } = _a, props = __rest(_a, ["name"]);
    const [IconComponent, setIconComponent] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(false);
    React.useEffect(() => {
        const loadIcon = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                setLoading(true);
                setError(false);
                // Convert icon name to component name
                const componentName = name
                    .split(/[-_]/)
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join("");
                const iconModule = yield import(`./icons/${componentName}`);
                setIconComponent(() => iconModule.default);
            }
            catch (err) {
                console.warn(`Failed to load icon: ${name}`);
                setError(true);
            }
            finally {
                setLoading(false);
            }
        });
        loadIcon();
    }, [name]);
    if (loading) {
        return (React.createElement("div", { style: { width: props.size || 24, height: props.size || 24 } }));
    }
    if (error || !IconComponent) {
        // Fallback icon
        return (React.createElement("svg", Object.assign({ width: props.size || 24, height: props.size || 24, viewBox: "0 0 24 24", fill: props.color || "currentColor" }, props),
            React.createElement("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" })));
    }
    return React.createElement(IconComponent, Object.assign({}, props));
};

exports.Add = Add;
exports.ArrowBack = ArrowBack;
exports.ArrowDownward = ArrowDownward;
exports.ArrowForward = ArrowForward;
exports.ArrowUpward = ArrowUpward;
exports.CalendarToday = CalendarToday;
exports.Check = Check;
exports.CheckCircle = CheckCircle;
exports.Close = Close;
exports.CloudDownload = CloudDownload;
exports.Delete = Delete;
exports.Download = Download;
exports.Edit = Edit;
exports.Error = Error$1;
exports.Favorite = Favorite;
exports.Help = Help;
exports.History = History;
exports.Home = Home;
exports.Icon = Icon;
exports.Info = Info;
exports.Lock = Lock;
exports.LockOpen = LockOpen;
exports.Menu = Menu;
exports.Notifications = Notifications;
exports.Person = Person;
exports.Schedule = Schedule;
exports.Search = Search;
exports.Settings = Settings;
exports.Share = Share;
exports.Star = Star;
exports.Sync = Sync;
exports.Upload = Upload;
exports.Visibility = Visibility;
exports.VisibilityOff = VisibilityOff;
exports.Warning = Warning;
//# sourceMappingURL=index.js.map
