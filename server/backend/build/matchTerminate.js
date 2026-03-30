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
// src/matchTerminate.ts
var matchTerminate_exports = {};
__export(matchTerminate_exports, {
    matchLeave: function matchLeave1() {
        return matchLeave;
    },
    matchTerminate: function matchTerminate1() {
        return matchTerminate;
    }
});
module.exports = __toCommonJS(matchTerminate_exports);
function matchLeave(ctx, logger, nk, dispatcher, tick, state, presences) {
    var leftPlayers = state.players.filter(function(p) {
        return presences.find(function(left) {
            return left.userId === p.userId;
        });
    });
    if (leftPlayers.length > 0) {
        logger.info("Player left, aborting match");
        var remainingPlayer = state.players.find(function(p) {
            return !leftPlayers.some(function(lp) {
                return lp.userId === p.userId;
            });
        });
        dispatcher.broadcastMessage(4, JSON.stringify({
            status: "aborted",
            reason: "Player disconnected",
            winner: (remainingPlayer === null || remainingPlayer === void 0 ? void 0 : remainingPlayer.piece) || null
        }));
        if (remainingPlayer) {
            nk.storageWrite([
                {
                    collection: "match_results",
                    key: state.matchId,
                    userId: remainingPlayer.userId,
                    value: {
                        players: state.players,
                        winner: remainingPlayer.piece,
                        status: "aborted",
                        board: state.board,
                        timestamp: Date.now()
                    },
                    permissionRead: 2,
                    permissionWrite: 0
                }
            ]);
        }
        return null;
    }
    return {
        state: state
    };
}
function matchTerminate(ctx, logger, nk, dispatcher, tick, state, graceSeconds) {
    dispatcher.broadcastMessage(4, JSON.stringify({
        status: "terminated",
        reason: "Server shutting down",
        grace: graceSeconds
    }));
    return null;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    matchLeave: matchLeave,
    matchTerminate: matchTerminate
});
