# Ramana Seva Desk

A separate, private website where the Ashram's staff propose changes to www.gururamana.org and the President approves them. Nothing reaches the public website until the President approves it.

## How it works

1. **Staff sign in** and choose what to change: the notice banner, daily timings and opening hours, the calendar of events, contact details, or Ramana Sevaka's answers.
2. They edit a simple form. Below it, **"Your changes"** shows exactly what will change, before and after.
3. They add a short note and press **Send to the President for approval**.
4. **The President signs in** and sees what is waiting. For each change there is a before-and-after comparison in plain words and a **preview of the website** with the change in place.
5. The President presses **Approve and publish** (the website updates itself in about two minutes) or **Send back** with a note. Staff can revise a sent-back change and send it again.
6. Every decision is kept: who proposed, who approved or sent back, when, and why.

There are exactly two accounts: the **President** (approves) and **one staff member** (proposes).

### Behind the scenes

The desk keeps no database. It works through the website's GitHub repository on the staff's behalf: each proposal becomes a branch and a pull request, approving merges it into `main`, and the host (Vercel) publishes `main` automatically. Vercel also builds a preview of every proposal, which is the preview link the President sees. Staff and the President never need to use GitHub.

## Setting it up (once)

### 1. GitHub access token

On GitHub, signed in as the owner of the website repository: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

- Repository access: **Only select repositories** → the website repository
- Permissions: **Contents: Read and write**, **Pull requests: Read and write**, **Deployments: Read-only**
- Expiry: up to one year. Put a reminder in the calendar to make a new one before it expires.

Keep the token secret. It goes only into the desk's settings (step 3).

### 2. Passwords

On a computer with this repository:

```bash
cd desk
npm install
npm run hash-password
```

Type the President's password (at least 12 characters). Copy the line it prints. Do the same for the staff member. Give each person their password privately; the desk stores only the scrambled version.

### 3. Put the desk online (Vercel)

1. Vercel → **Add New → Project** → import the same GitHub repository again.
2. Set **Root Directory** to `desk`. Name the project something like `ramana-seva-desk`.
3. Under **Environment Variables**, add every setting from `.env.example` with real values.
4. Deploy. Optionally give it its own address, e.g. `desk.gururamana.org` (Vercel → Project → Domains).

The main website's Vercel project must stay connected to the repository so it republishes when a change is approved and builds previews of proposals.

### Changing a password or the staff member

Run `npm run hash-password` again, replace the `..._PASSWORD_HASH` (and `STAFF_NAME` / `STAFF_EMAIL`) in Vercel's settings, and redeploy the desk. To sign everyone out at once, change `SESSION_SECRET`.

## Running it on a computer

```bash
cd desk
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3200
```

## Safety

- Passwords are stored only as scrypt hashes; sign-in sessions are signed cookies that last 12 hours.
- After 5 wrong passwords, that email is locked for 15 minutes.
- Only the President's account can approve or send back; this is checked on the server, not just hidden in the page.
- The desk is hidden from search engines and cannot be shown inside other sites.
