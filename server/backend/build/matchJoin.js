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
// src/matchJoin.ts
var matchJoin_exports = {};
__export(matchJoin_exports, {
    matchJoin: function matchJoin1() {
        return matchJoin;
    },
    matchJoinAttempt: function matchJoinAttempt1() {
        return matchJoinAttempt;
    }
});
module.exports = __toCommonJS(matchJoin_exports);
function matchJoinAttempt(ctx, logger, nk, dispatcher, tick, state, presence) {
    var players = state.players;
    var initial = "X";
    var p = players.find(function(p2) {
        return p2.userId === ctx.userId;
    });
    if (p) {
        return {
            state: state,
            accept: true
        };
    }
    logger.info("%v", state.players);
    if (players.length < 2) {
        players[0] && players[0].piece === "X" ? initial = "O" : null;
        state.players.push({
            userId: ctx.userId,
            piece: initial
        });
        return {
            state: state,
            accept: true
        };
    } else {
        return {
            state: state,
            accept: false,
            rejectMessage: "Full Room"
        };
    }
}
function matchJoin(ctx, logger, nk, dispatcher, tick, state, presences) {
    return {
        state: state
    };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    matchJoin: matchJoin,
    matchJoinAttempt: matchJoinAttempt
});
