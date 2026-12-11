# Next.js contact form with TrivSend

A contact form built with Next.js (App Router, Server Actions) that sends each message to your inbox through [TrivSend](https://trivsend.com). Deploy it to Vercel in one click, or use it as a starting point for any app that sends email.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftrivaandigital%2Ftrivsend-nextjs-starter&env=TRIVSEND_API_KEY,TRIVSEND_FROM,CONTACT_TO&envDescription=A%20TrivSend%20API%20key%2C%20a%20sender%20on%20your%20verified%20domain%2C%20and%20the%20inbox%20that%20receives%20messages&envLink=https%3A%2F%2Fgithub.com%2Ftrivaandigital%2Ftrivsend-nextjs-starter%23environment-variables&project-name=trivsend-contact-form&repository-name=trivsend-contact-form)

## What it does

- A form with name, email and message, sent with a Server Action, so the API key stays on the server.
- Every message goes to **your** address (`CONTACT_TO`), with Reply-To set to the visitor. The form can't be used to send email to anyone else.
- A hidden field catches most bots, and every field has a length limit.
- The email has both HTML and plain text, with the visitor's input escaped.

## Environment variables

| Name | Value |
| --- | --- |
| `TRIVSEND_API_KEY` | A TrivSend API key with **Sending access** (`ts_...`). A test key (`ts_test_...`) logs every email without delivering it. |
| `TRIVSEND_FROM` | The sender, on a domain verified in TrivSend, for example `Website <forms@notify.example.com>` |
| `CONTACT_TO` | The inbox that receives the messages |

To get them:
1. Sign up at [trivsend.com](https://app.trivsend.com/signup). The Free plan covers 3,000 emails a month, with no card.
2. Add and verify your sending domain under **Domains**. TrivSend can add the DNS records for you on Cloudflare and GoDaddy.
3. Create a key with **Sending access** under **API keys**.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the three values
npm run dev
```

Open http://localhost:3000 and send yourself a message. Every email appears in the TrivSend log with its delivery status.

## Learn more

- [How to send email from Next.js on Vercel](https://trivsend.com/blog/send-email-nextjs-vercel/), the full guide
- [TrivSend developer guide](https://trivsend.com/docs/)
- [Node.js SDK](https://www.npmjs.com/package/trivsend)

## License

MIT
