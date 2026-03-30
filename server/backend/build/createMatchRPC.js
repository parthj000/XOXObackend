"use strict";
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = function __export(target, all) {
    for(var name in all)__defProp(target, name, {
        get: all[name],
        enumerable: true
    });
};
var __copyProps = function __copyProps(to, from, except, desc) {
    if (from && (typeof from === "undefined" ? "undefined" : _type_of(from)) === "object" || typeof from === "function") {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            var _loop = function() {
                var key = _step.value;
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: function get() {
                        return from[key];
                    },
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for(var _iterator = __getOwnPropNames(from)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    }
    return to;
};
var __toCommonJS = function __toCommonJS(mod) {
    return __copyProps(__defProp({}, "__esModule", {
        value: true
    }), mod);
};
// src/createMatchRPC.ts
var createMatchRPC_exports = {};
__export(createMatchRPC_exports, {
    createMatchRPC: function createMatchRPC1() {
        return createMatchRPC;
    }
});
module.exports = __toCommonJS(createMatchRPC_exports);
function createMatchRPC(context, logger, nk, payload) {
    logger.debug("CreateMatchRPC invoked...");
    var data = JSON.parse(payload);
    var mode = data === null || data === void 0 ? void 0 : data.mode;
    if (mode !== "Interval") {
        mode = "Classic";
    }
    var matchId = nk.matchCreate("tic_tac_toe", {
        mode: mode
    });
    logger.info(matchId, " -------------------------------------------------");
    return JSON.stringify({
        match_id: String(matchId)
    });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    createMatchRPC: createMatchRPC
});
