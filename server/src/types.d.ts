type X = "X";
type O = "O";

type BoardPos = X | O | null;

export interface Player {
  userId: string;
  piece: X | O;
}

export interface State {
  matchId: string;
  players: Player[];
  turn: X | O;
  board: BoardPos[];
  turnStartTimestamp?: number;
  mode: "Classic" | "Interval";
  startTime: number;
}

export interface MoveInterface {
  move: number;
}
