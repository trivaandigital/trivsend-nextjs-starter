"use client";

import { useActionState } from "react";
import { sendMessage, type State } from "./actions";

export default function Home() {
  const [state, action, pending] = useActionState<State, FormData>(sendMessage, null);

  return (
    <main>
      <h1>Contact us</h1>
      <p className="lead">Messages are sent to our inbox through TrivSend.</p>
      <form action={action}>
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          Message
          <textarea name="message" required maxLength={5000} />
        </label>
        <div className="hp" aria-hidden="true">
          <label>
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
        {state && (
          <p className={state.ok ? "status" : "status error"} role="status">
            {state.message}
          </p>
        )}
      </form>
      <footer>
        Built with <a href="https://nextjs.org">Next.js</a> and <a href="https://trivsend.com">TrivSend</a>.
      </footer>
    </main>
  );
}
