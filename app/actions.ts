"use server";

import { TrivSend } from "trivsend";

export type State = { ok: boolean; message: string } | null;

const trivsend = new TrivSend(process.env.TRIVSEND_API_KEY);

const field = (form: FormData, name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Sends the visitor's message to CONTACT_TO, with Reply-To set to the visitor. The recipient is
 * always your own address, never one typed into the form, so the form can't be used to send email
 * to strangers.
 */
export async function sendMessage(_prev: State, form: FormData): Promise<State> {
  // Bots fill every field; people never see this one.
  if (field(form, "company", 200) !== "") return { ok: true, message: "Thanks! Your message was sent." };

  const name = field(form, "name", 100);
  const email = field(form, "email", 254);
  const message = field(form, "message", 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please fill in your name, a valid email address and a message." };
  }

  const { error } = await trivsend.emails.send({
    from: process.env.TRIVSEND_FROM ?? "",
    to: process.env.CONTACT_TO ?? "",
    reply_to: email,
    subject: `Contact form: ${name}`,
    text: `${message}\n\nFrom: ${name} <${email}>`,
    html: `<p>${escape(message).replace(/\n/g, "<br>")}</p><p>From: ${escape(name)} &lt;${escape(email)}&gt;</p>`,
    tags: [{ name: "source", value: "contact_form" }],
  });

  if (error) {
    console.error(`TrivSend: ${error.name}: ${error.message}`);
    return { ok: false, message: "Sorry, your message couldn't be sent. Please try again later." };
  }
  return { ok: true, message: "Thanks! Your message was sent." };
}
