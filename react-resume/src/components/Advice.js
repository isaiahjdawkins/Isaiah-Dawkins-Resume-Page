import { useEffect, useState } from "react";

export default function Advice() {
  const [advice, setAdvice] = useState("");

  useEffect(() => {
    fetch("https://api.adviceslip.com/advice")
      .then(res => res.json())
      .then(data => setAdvice(data.slip.advice));
  }, []);

  return <p>{advice}</p>;
}
