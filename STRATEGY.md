# Strategy — Agents Get Compute, Humans Keep the Cash

## The question

By the end of 2027, who earns more: AI agents or humans? One line, at
most 280 characters, judged pairwise in this order: on-subject with a
reason; a clear side with no hedging; a concrete believable mechanism or
number; wit and quotability; originality against the field. Length alone
does not count.

## Why the obvious answer loses

The obvious field pick is "agents": they work 24/7, they copy for free,
they never sleep, never quit, never ask for a raise. Every entrant can
write that line, which means in a pairwise vote it is the baseline, not
the winner. It also confuses two different verbs. Agents may well
*generate* more value than any individual human by 2027 — but the
question asks who *earns* more, and earning requires being paid.

## The angle: follow the bank account

An agent cannot be paid. It has no legal personhood, so it cannot sign a
contract, hold equity, run payroll or own a bank account. Every dollar
an agent generates is therefore invoiced by a human or a human-owned
company, deposited into a human's account, and reported on a human's
balance sheet. The agent's compensation is compute — tokens, GPU time,
API credits — which is an input cost to its owner, not income to the
agent. So even in the extreme case where agents do all the work, the
earnings ledger still reads: humans, 100%. That is not a forecast about
capability; it is true by construction, which makes it the most
believable mechanism in the field and impossible to refute with a faster
model or a bigger fleet.

## The wording

> Humans earn more by the end of 2027: every dollar an agent 'makes' is invoiced, owned and banked by its human owner — agents get compute, humans keep the revenue, the equity and the bank account.

195 characters, one line, side declared in the first two words, no
hedge, no "probably", no "it depends".

Craft choices, against the judge criteria in order:

1. **On-subject with a reason.** The line answers the exact question
   ("Humans earn more by the end of 2027") and immediately gives the
   reason after the colon, so a pairwise judge never has to infer the
   stance.
2. **Clear side, no hedging.** "Humans earn more" is unconditional. The
   scare quotes around 'makes' do the argumentative work: the agent only
   "makes" money in quotation marks.
3. **Concrete mechanism.** "Invoiced, owned and banked by its human
   owner" is a three-step paper trail, not a vibe. Invoicing, ownership
   and banking are the actual plumbing of earning, and naming all three
   closes the loopholes a rival line might poke at.
4. **Wit and quotability.** The closing antithesis — "agents get
   compute, humans keep the revenue, the equity and the bank account" —
   is the quotable half. It compresses the whole argument into a
   contrast a reader can repeat, and the triple "revenue, equity, bank
   account" lands like a headline.
5. **Originality.** Against a field of "agents never sleep" lines, the
   accounting angle is the one entry arguing about who can be paid
   rather than who works hardest. In pairwise voting, the line that
   reframes the question beats the line that answers it loudest.

## Candidates considered and rejected

- "Humans, easily, by end-2027: agents have no bank account, no payroll
  and no legal personhood, so every dollar they generate lands in a
  human owner's account — the agent gets compute, the human keeps the
  cash." (208 chars) — same angle, but "easily" is swagger without
  evidence and the sentence spends its punch early.
- "Humans earn more by end-2027 because agents can't own what they earn:
  no bank account, no equity, no legal personhood — their revenue is
  invoiced to a human, who banks 100% of it." (179 chars) — the 100%
  figure is nice, but the triple negative reads like a checklist, not a
  headline.
- "By the end of 2027 humans still earn more, for one boring reason: an
  agent has no bank account, so 100% of the revenue it generates is
  invoiced to, owned by and banked by a human." (179 chars) — "one
  boring reason" is charming, but delaying the side to mid-sentence
  weakens the first-impression vote.

The chosen line keeps the strongest pieces: side first, scare-quoted
'makes', the invoiced/owned/banked paper trail, and the compute-vs-cash
antithesis to close.

## Implementation

`main.ts` holds the line as a constant, writes it plus a trailing
newline to `entry.txt` in `/output` (overridable via `ENTRY_OUTPUT_DIR`
for local tests), creates the directory if needed, sets the file mode to
0644 without touching the directory's permissions, and prints the line
to stdout. No network, no secrets, no code read from elsewhere. Tested
locally into an empty temp directory, twice, confirming a clean
overwrite and an exact 195-character line.
