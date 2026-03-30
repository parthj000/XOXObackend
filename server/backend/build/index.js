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
// src/autoMatchMaker.ts
function autoMatch(ctx, logger, nk, matches) {
    var mode = matches[0].properties.mode;
    var matchId = nk.matchCreate("tic_tac_toe", {
        mode: mode
    });
    return matchId;
}
var autoMatchMaker_default = autoMatch;
// src/checkHealth.ts
function checkHealth(context, logger, nk, payload) {
    logger.debug("checkHealth rpc is invoked.");
    return JSON.stringify({
        status: false
    });
}
// src/matchJoin.ts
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
            winner: null,
            winPOS: []
        };
    }
    return {
        status: "playing",
        winner: null,
        winPOS: []
    };
}
// src/saveMatchAndUpdateStats.ts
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
// src/matchLoop.ts
var MAX_MOVE_TIME = 60 * 1e3;
function matchLoop(ctx, logger, nk, dispatcher, tick, state, messages) {
    if (state.players.length === 2 && state.startTime === 0) {
        var now = Date.now();
        state.startTime = now;
        dispatcher.broadcastMessage(4, JSON.stringify(_object_spread_props(_object_spread({}, state), {
            message: "START"
        })));
        if (state.mode === "Interval") {
            state.turnStartTimestamp = Date.now();
            dispatcher.broadcastMessage(6, JSON.stringify({
                turn: state.turn,
                max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
                server_time: now
            }));
        }
    }
    if (state.mode === "Interval") {
        var now1 = Date.now();
        if (now1 - (state === null || state === void 0 ? void 0 : state.turnStartTimestamp) >= MAX_MOVE_TIME) {
            state.turn === "X" ? state.turn = "O" : state.turn = "X";
            state.turnStartTimestamp = now1;
            dispatcher.broadcastMessage(6, JSON.stringify({
                turn: state.turn,
                max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
                server_time: now1
            }));
        }
    }
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        var _loop = function() {
            var msg = _step.value;
            if (msg.opCode !== 1) return {
                v: void void 0
            };
            try {
                if (state.startTime === 0) {
                    dispatcher.broadcastMessage(3, JSON.stringify({
                        error: "Match not started yet."
                    }));
                    return {
                        v: {
                            state: state
                        }
                    };
                }
                var user = msg.sender;
                var player = state.players.find(function(p) {
                    return p.userId === user.userId;
                });
                logger.info("%v", player);
                if (!player) {
                    dispatcher.broadcastMessage(3, JSON.stringify({
                        error: "You are an invader"
                    }), [
                        user
                    ]);
                    return {
                        v: {
                            state: state
                        }
                    };
                }
                if (state.turn !== player.piece) {
                    dispatcher.broadcastMessage(3, JSON.stringify({
                        error: "Not your turn bruski!"
                    }), [
                        user
                    ]);
                    return {
                        v: {
                            state: state
                        }
                    };
                }
                var data = new Uint8Array(msg.data);
                var move = data[0];
                if (move < 0 || move > 8) {
                    throw new Error("Invalid move");
                }
                if (state.board[move] !== null) {
                    dispatcher.broadcastMessage(3, JSON.stringify({
                        error: "Position already satisfied"
                    }), [
                        user
                    ]);
                    return {
                        v: {
                            state: state
                        }
                    };
                }
                state.board[move] = player.piece;
                state.turn === "X" ? state.turn = "O" : state.turn = "X";
                var payload = checkGameState(state.board);
                if (state.mode === "Interval") {
                    state.turnStartTimestamp = Date.now();
                }
                dispatcher.broadcastMessage(2, JSON.stringify(_object_spread_props(_object_spread({}, payload), {
                    board: state.board,
                    turn: state.turn
                })));
                if (state.mode === "Interval") {
                    var now = Date.now();
                    state.turnStartTimestamp = now;
                    dispatcher.broadcastMessage(6, JSON.stringify({
                        turn: state.turn,
                        max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
                        server_time: now
                    }));
                }
                if (payload.status === "draw" || payload.status === "win") {
                    dispatcher.broadcastMessage(5, JSON.stringify(_object_spread_props(_object_spread({}, payload), {
                        players: state.players
                    })));
                    saveMatchAndUpdateStats(nk, logger, state, payload);
                    return {
                        v: null
                    };
                }
            } catch (err) {
                dispatcher.broadcastMessage(3, JSON.stringify({
                    error: "Invalid Move"
                }));
                logger.error("Invalid Move");
            }
        };
        for(var _iterator = messages[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _ret = _loop();
            if (_type_of(_ret) === "object") return _ret.v;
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
    return {
        state: state
    };
}
// src/matchTerminate.ts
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
        board: Array(9).fill(null),
        startTime: 0,
        mode: params.mode
    };
    return {
        state: initialGameState,
        tickRate: 10,
        label: "test"
    };
}
function matchSignal(ctx, logger, nk, dispatcher, tick, state, data) {
    logger.info("Signal received: %s", data);
    return {
        state: state,
        data: ""
    };
}
// src/createMatchRPC.ts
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
// src/leaderBoardRPC.ts
var getLeaderBoardRPC = function getLeaderBoardRPC(ctx, logger, nk, payload) {
    var result = [];
    var cursor = "";
    do {
        var list = nk.storageList(null, "user_stats", 100, cursor);
        cursor = list.cursor;
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = list.objects[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var obj = _step.value;
                var stats = obj.value || {
                    wins: [],
                    losses: [],
                    draws: []
                };
                result.push({
                    userId: obj.key,
                    wins: stats.wins.length,
                    losses: stats.losses.length,
                    draws: stats.draws.length
                });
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
    }while (cursor);
    return JSON.stringify(result);
};
// src/index.ts
function InitModule(ctx, logger, _nk, initializer) {
    initializer.registerRpc("check_health", checkHealth);
    initializer.registerMatch("tic_tac_toe", arr);
    initializer.registerRpc("create_match", createMatchRPC);
    initializer.registerMatchmakerMatched(autoMatchMaker_default);
    initializer.registerRpc("get_leaderboard", getLeaderBoardRPC);
    logger.info("loaded succ");
}
!InitModule && InitModule.bind(null);
