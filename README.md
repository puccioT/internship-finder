# Internship Finder

**Real internships from European tech companies, ranked for *your* profile, with an explanation for every score.**

![Internship Finder demo](docs/demo.gif)

🔗 Live: [internship-finder-black-five.vercel.app](https://internship-finder-black-five.vercel.app)

## Why I built it

I'm a business-school student (EM Lyon) looking for a Product / Strategy internship abroad, in Berlin, Amsterdam, Munich, Dublin, London or Zurich. Searching meant opening dozens of career pages, reading postings in three languages and guessing whether I was a fit. Job boards were noisy, and the "AI matchers" I tried gave a percentage with no reasoning behind it.

So I built the tool I wanted: real offers, refreshed every day, ranked against what I can actually do, and honest about why.

The first prototype ran on generated, fake offers. It looked great and was useless, so I rebuilt it from scratch on real data.

## What it does

- **Real offers, every day**: internships, apprenticeships and working-student roles from ~140 companies, collected nightly from their public career pages (startups like Doctolib, Celonis, GetYourGuide, Upvest, Trade Republic; large groups like Philips, Visa, ING, Airbus, Salesforce)
- **AI reads every posting once**: role type, required skills, languages, start date, duration, remote policy and a short summary
- **An explainable score out of 100**: 50 points for the role fit, 50 for the share of required skills you cover, with the reasoning shown on every offer
- **Filters that respect reality**: country, contract type, *when you can start*, and offers requiring a language you don't speak, always with a note saying what was hidden, never silently
- **Shows the gap**: skills you cover (and through which related skill), skills to learn, and the skills most requested in your target roles ("adding SQL would unlock 8 strong matches")
- **A LinkedIn message drafted for you**, based only on skills you really have
- **An application tracker**: to apply → applied → interview → closed, with follow-up reminders after 7 days
- No account: a 1-minute onboarding, and your profile stays in your browser

## Product decisions

- **The AI explains, it doesn't decide.** The score is computed by rules anyone can check; AI is used where it's genuinely better: reading messy, multilingual postings and drafting a message.
- **Transparency over magic.** Hidden offers are counted and can be shown; AI summaries are labelled as such and link to the original posting.
- **Clean the AI's output in code.** LLM output is inconsistent ("G-Sheets" vs "Google Sheets", "Q1/27", "ASAP"…), so skills and start dates are normalised by deterministic, tested Python, not by a better prompt.
- **Fix coverage with data, not guesses.** Startup-only sources missed the companies that hire the most interns, so I added a Workday connector for large groups, then made it fetch details only for new offers to stay under rate limits.
- **Zero running cost by design.** Free tiers only, with guardrails (cache, per-user and daily limits, template fallback) so a traffic spike degrades gracefully instead of creating a bill.
- **Measure before building more.** Usage analytics and a feedback form went in before any new feature; the next features will come from what testers actually do.

## How it works

```
Career pages ──► collect ──► SQLite ──► extract (Gemini) ──► export ──► offers.json ──► Next.js app
8 platforms       intern       history,    structured JSON,      skill aliases,               score computed
(Greenhouse,      filter,      first seen,  once per offer        start-date parser,           in the browser
Lever, Ashby,     dedup        still live?                        country filter
Workday…)
                         ▲ every night on GitHub Actions; Vercel redeploys when the data changes
```

## Tech

- **Data pipeline**: Python, httpx, SQLite, pandas; public JSON APIs of 8 applicant-tracking systems (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Personio, Recruitee, Workday)
- **AI**: Gemini via `google-genai`, structured output with a Pydantic schema, temperature 0, fallback model and timeouts
- **Web app**: Next.js (App Router), plain CSS, custom design; a server route keeps the API key private for the LinkedIn message
- **Ops**: GitHub Actions (nightly refresh with time budgets and a publish safeguard), Vercel, Umami analytics, Tally feedback form

Prototyped with Gemini in Cursor, then rebuilt, debugged and shipped with Claude.

<details>
<summary><b>Run it locally</b></summary>

```bash
# Data pipeline (Python 3.11+)
python -m venv venv && venv\Scripts\activate      # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
echo GEMINI_API_KEY=your_key > .env              # free key from Google AI Studio
python -m src.sources.probe_ats                  # detect which platform each company uses
python -m src.collect                            # fetch internships
python -m src.extract                            # AI reading of new offers
python -m src.export                             # write web/public/data/offers.json

# Web app (Node 20+)
cd web
npm install
echo GEMINI_API_KEY=your_key > .env.local        # only needed for the LinkedIn message
npm run dev                                      # http://localhost:3000
```
</details>

## Roadmap

- [x] Real offers from 8 platforms, refreshed every night
- [x] AI extraction, skill and start-date normalisation, explainable matching
- [x] Onboarding, language and start-date filters, application tracker, AI LinkedIn message
- [x] Public launch with analytics and a feedback form
- [ ] User tests and a first round of iterations
- [ ] Measure AI extraction quality on 50 hand-labelled offers
- [ ] More sources (Teamtailor, Welcome to the Jungle) and a weekly email digest

## Limitations

Coverage depends on the company list: some employers (Zalando, Booking.com, Klarna…) use platforms that aren't supported yet. AI summaries can be wrong. Always read the original posting before applying.

## Disclaimer

A personal, non-commercial project. Job postings belong to the companies that publish them; this tool only links to their official career pages. If you represent a company and want your offers removed, please open an issue.
