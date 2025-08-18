import React, { useEffect, useState } from "react";

function Header() {
  const [dateHeading, setDateHeading] = useState("");

  useEffect(() => {
    const now = new Date();
    const options = { day: "numeric", month: "long", weekday: "long" };
    setDateHeading(now.toLocaleDateString("en-US", options));
  }, []);

  return (
    <header className="header">
      <h1>Task Manager</h1>
      <h3>{dateHeading}</h3>
    </header>
  );
}

export default Header;
