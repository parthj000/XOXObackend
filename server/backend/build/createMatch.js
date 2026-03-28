"use strict";
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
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
// src/createMatch.ts
var createMatch_exports = {};
__export(createMatch_exports, {
    arr: function arr1() {
        return arr;
    }
});
module.exports = __toCommonJS(createMatch_exports);
// src/gameLogic.ts
function checkGameState(board) {
    var winPatterns = [
        [
            0,
            1,
            2
        ],
        [
            3,
            4,
            5
        ],
        [
            6,
            7,
            8
        ],
        [
            0,
            3,
            6
        ],
        [
            1,
            4,
            7
        ],
        [
            2,
            5,
            8
        ],
        [
            0,
            4,
            8
        ],
        [
            2,
            4,
            6
        ]
    ];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = winPatterns[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _step_value = _sliced_to_array(_step.value, 3), a = _step_value[0], b = _step_value[1], c = _step_value[2];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return {
                    status: "win",
                    winner: board[a],
                    winPOS: [
                        a,
                        b,
                        c
                    ]
                };
            }
        }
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
    var isDraw = board.every(function(cell) {
        return cell !== null;
    });
    if (isDraw) {
        return {
            status: "draw",
            winner: null
        };
    }
    return {
        status: "playing",
        winner: null
    };
}
// src/createMatch.ts
var arr = {
    matchInit: matchInit,
    matchJoinAttempt: matchJoinAttempt,
    matchJoin: matchJoin,
    matchLeave: matchLeave,
    matchLoop: matchLoop,
    matchTerminate: matchTerminate,
    matchSignal: matchSignal
};
function matchInit(ctx, logger, nk, params) {
    logger.info("Match initialized=========================================================");
    var initialGameState = {
        matchId: ctx.matchId,
        players: [],
        turn: "X",
        board: Array(9).fill(null)
    };
    return {
        state: initialGameState,
        tickRate: 10,
        label: "test"
    };
}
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
    if (players.length <= 2) {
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
            rejectMessage: "Full Message"
        };
    }
}
function matchJoin(ctx, logger, nk, dispatcher, tick, state, presences) {
    return {
        state: state
    };
}
function matchLeave(ctx, logger, nk, dispatcher, tick, state, presences) {
    presences.forEach(function(p) {
        logger.info("Player left: %s", p.userId);
        state.players = state.players.filter(function(id) {
            return id !== p.userId;
        });
    });
    return {
        state: state
    };
}
function matchLoop(ctx, logger, nk, dispatcher, tick, state, messages) {
    messages.forEach(function(msg) {
        if (msg.opCode !== 1) return;
        logger.info("%v", state.players);
        try {
            if (state.players.length !== 2) {
                dispatcher.broadcastMessage(0, JSON.stringify({
                    error: "Match not started yet!"
                }));
                return {
                    state: state
                };
            }
            var user = msg.sender;
            var player = state.players.find(function(p) {
                return p.userId === user.userId;
            });
            logger.info("%v", player);
            if (!player) {
                dispatcher.broadcastMessage(0, JSON.stringify({
                    error: "You are an invader"
                }), [
                    user
                ]);
                return {
                    state: state
                };
            }
            if (state.turn !== player.piece) {
                dispatcher.broadcastMessage(0, JSON.stringify({
                    error: "Not your turn bruski!"
                }), [
                    user
                ]);
                return {
                    state: state
                };
            }
            var data = new Uint8Array(msg.data);
            var move = data[0];
            if (move < 0 || move > 8) {
                throw new Error("Invalid move");
            }
            if (state.board[move] !== null) {
                dispatcher.broadcastMessage(0, JSON.stringify({
                    error: "Position already satisfied"
                }));
                return {
                    state: state
                };
            }
            state.board[move] = player.piece;
            state.turn === "X" ? state.turn = "O" : state.turn = "X";
            var payload = checkGameState(state.board);
            dispatcher.broadcastMessage(0, JSON.stringify(_object_spread_props(_object_spread({}, payload), {
                board: state.board,
                turn: state.turn
            })));
            if (payload.status === "draw" || payload.status === "win") {
                nk.storageWrite([
                    {
                        collection: "match_results",
                        key: state.matchId,
                        userId: state.players[0].userId,
                        // owner (any one)
                        value: {
                            players: state.players,
                            winner: payload.winner,
                            status: payload.status,
                            board: state.board,
                            timestamp: Date.now()
                        },
                        permissionRead: 2,
                        permissionWrite: 0
                    }
                ]);
            }
        } catch (err) {
            dispatcher.broadcastMessage(0, JSON.stringify({
                error: "Invalid Move"
            }));
            logger.error("Invalid Move");
        }
    });
    return {
        state: state
    };
}
function matchTerminate(ctx, logger, nk, dispatcher, tick, state, graceSeconds) {
    logger.info("Match terminating");
    return {
        state: state
    };
}
function matchSignal(ctx, logger, nk, dispatcher, tick, state, data) {
    logger.info("Signal received: %s", data);
    return {
        state: state,
        data: ""
    };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    arr: arr
});
