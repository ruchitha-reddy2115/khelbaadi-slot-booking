# Bug log

# Bug Log – Khelbaadi Turf Booking System

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
|---|---|---|---|---|---|
| 1 | C2 | The 11 PM–12 AM slot was missing on Saturday, even though the venue stays open until midnight. | `src/slots.js`, `openHours()`: The function used the regular closing time and ignored the `lateClose` configuration for Fridays and Saturdays. | Updated the opening-hours logic to use the late closing time on configured days. | `test/...test.js`: [Actual late-closing test name] |
| 2 | C3 | A Thursday 5 PM booking showed ₹800 instead of the expected ₹1,400. | `src/pricing.js`, `priceFor()`: The peak pricing condition used `hour > 17` instead of `hour >= 17`. | Changed the condition to `hour >= 17` so peak pricing starts at 5 PM. | `test/...test.js`: [Actual 5 PM pricing test name] |
| 3 | C5 | A valid Indian mobile number entered with +91 was rejected. | `src/phone.js`, `normalisePhone()`: The function removed spaces but did not normalize country codes and other accepted number formats. | Updated phone normalization to remove spaces and hyphens and handle +91/91 prefixes before validating the 10-digit number. | `test/...test.js`: [Actual phone normalization test name] |

## The migration I added

**File name:** [Enter your actual migration filename]

**What it creates:** [Describe the database table, index, or constraint created by your migration.]

**Why JavaScript alone could not stop double bookings:**

JavaScript validation alone cannot guarantee that two customers will not book the same slot simultaneously. Two requests can pass the availability check at nearly the same time. A database-level constraint or transaction is needed to ensure that only one booking can be confirmed for a particular slot.

## Replay results

- **Self-check day 2026-11-28:** [Paste the last line printed by `npm run replay -- data/replay-2026-11-28.jsonl`]
- **Proof day 2026-12-05:** [Paste the `fingerprint` line.]

## One thing I learned

I learned how to identify the root cause of bugs by reading customer complaints and checking the application code. I also learned the importance of writing automated tests, handling date and time conditions correctly, validating user input, and using database constraints to prevent duplicate bookings.
