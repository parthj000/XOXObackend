import { useEffect, useState } from "react";

type Props = {
  deadline: number;
  serverTime: number;
};

export default function Timer({ deadline, serverTime }: Props) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const syncOffset = Date.now() - serverTime;

    const interval = setInterval(() => {
      const adjustedNow = Date.now() - syncOffset;
      const remaining = Math.max(0, deadline - adjustedNow);
      setTimeLeft(Math.floor(remaining / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [deadline, serverTime]);

  return <div className="text-center text-xl font-bold">Time: {timeLeft}s</div>;
}
