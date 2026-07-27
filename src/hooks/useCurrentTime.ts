import { useEffect, useState } from "react";

export function useCurrentTime() {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
