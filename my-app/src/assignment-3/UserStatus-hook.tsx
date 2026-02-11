import { useState, useEffect } from "react";

type Status = "online" | "offline" | "away";

function useStatus(friendId: number) {
  const [status, setStatus] = useState<Status>("offline");

  useEffect(() => {
    const statuses: Status[] = ["online", "away", "offline"];

    let i = 0;
    const interval = setInterval(() => {
      setStatus(statuses[i % statuses.length]);
      i++;
    }, 3000);

    return () => clearInterval(interval);
  }, [friendId]);

  return status;
}

export default useStatus;
