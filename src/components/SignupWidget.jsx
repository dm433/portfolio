"use client";

import { useState } from "react";

export default function SignupWidget({ title, content }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setMessage(`Thanks for subscribing, ${email}!`);
  };

  return (
    <section className="widget" data-testid="signupWidget">
      <h2 className="widget-title" data-testid="signupWidgetTitle">{title}</h2>
      <p className="widget-body" data-testid="signupWidgetContent">{content}</p>
      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-label="Email address"
          data-testid="signupWidgetInput"
        />
        <button type="submit" data-testid="signupWidgetButton">
          Join
        </button>
      </form>
      <p className="signup-message" data-testid="signupWidgetMessage">
        {message}
      </p>
    </section>
  );
}
