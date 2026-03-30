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
// src/saveMatchAndUpdateStats.ts
var saveMatchAndUpdateStats_exports = {};
__export(saveMatchAndUpdateStats_exports, {
    saveMatchAndUpdateStats: function saveMatchAndUpdateStats1() {
        return saveMatchAndUpdateStats;
    }
});
module.exports = __toCommonJS(saveMatchAndUpdateStats_exports);
function saveMatchAndUpdateStats(nk, logger, state, payload) {
    var matchId = state.matchId;
    var players = state.players;
    nk.storageWrite([
        {
            collection: "match_results",
            key: matchId,
            userId: players[0].userId,
            value: {
                players: players,
                winner: payload.winner,
                status: payload.status,
                board: state.board,
                timestamp: Date.now()
            },
            permissionRead: 2,
            permissionWrite: 0
        }
    ]);
    var reads = players.map(function(p) {
        return {
            collection: "user_stats",
            key: p.userId,
            userId: p.userId
        };
    });
    var existing = nk.storageRead(reads);
    var statsMap = {};
    for(var i = 0; i < players.length; i++){
        var userId = players[i].userId;
        var record = existing[i];
        statsMap[userId] = (record === null || record === void 0 ? void 0 : record.value) || {
            userId: userId,
            wins: [],
            losses: [],
            draws: []
        };
    }
    players.forEach(function(player) {
        var userId = player.userId;
        var stats = statsMap[userId];
        if (payload.status === "draw") {
            if (!stats.draws.includes(matchId)) stats.draws.push(matchId);
        } else if (payload.status === "win") {
            if (player.piece === payload.winner) {
                if (!stats.wins.includes(matchId)) stats.wins.push(matchId);
            } else {
                if (!stats.losses.includes(matchId)) stats.losses.push(matchId);
            }
        }
    });
    var writes = players.map(function(p) {
        return {
            collection: "user_stats",
            key: p.userId,
            userId: p.userId,
            value: statsMap[p.userId],
            permissionRead: 2,
            permissionWrite: 0
        };
    });
    nk.storageWrite(writes);
    logger.info("Match + user stats updated");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    saveMatchAndUpdateStats: saveMatchAndUpdateStats
});
