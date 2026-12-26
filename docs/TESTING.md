# Manual test cases

Codex exercised the local app with browser controls and inspected the results. The checks used the in-app browser, Chrome 159 with emulated viewports, and curl on macOS 27.3.1. These are development observations. The candidate’s personal review and Postman captures are pending.

Run `npm run dev` and open [the directory](http://127.0.0.1:3000/). Each case starts independently.

## 1. Initial API response and list

**Preconditions** — The server is running with the supplied JSON file and network requests are allowed.

**Steps**

1. Run `curl -i http://127.0.0.1:3000/api/providers` and inspect the status, content type and array.
2. Load the page at 1366 × 924 and compare the cards with the response.

**Expected** — HTTP 200, JSON with ten distinct IDs and the same five fields on each record. The page shows ten cards with initials, name, category, city and description.

**Actual** — Passed. The endpoint returned `application/json` with IDs 1–10. The page showed “Showing 10 of 10 providers” in three columns, from Arjun Mehta to Harjit Singh. Every record also matched the SQL seed.

## 2. Instant case-insensitive search

**Preconditions** — All ten cards are visible and **All categories** is selected.

**Steps**

1. Enter `aRjUn` with spaces on both sides. Do not press Enter.
2. Replace it with `eLeCtRiCaL`, then `MuMbAi`.
3. Use **Clear search** (×).

**Expected** — The name, category and city searches return 1, 2 and 3 matches respectively. Clearing restores ten.

**Actual** — Passed. Arjun Mehta appeared first. Electrical returned Ravi Kumar and Kavya Menon. Mumbai returned Arjun Mehta, Imran Sheikh and Harjit Singh. Clearing restored all ten without a reload.

## 3. Category dropdown

**Preconditions** — Search is blank and all providers have loaded.

**Steps**

1. Inspect the choices and select **Cleaning**.
2. Switch to **All categories**, then **Plumbing**.

**Expected** — One option per category plus the all option. The count changes from 2 to 10 to 2, with only the selected trade shown.

**Actual** — Passed. Five unique categories appeared. Cleaning showed Priya Nair and Imran Sheikh. All restored ten. Plumbing showed Arjun Mehta and Mohan Joshi.

## 4. Combined filters, no results and reset

**Preconditions** — Start with all providers and a blank search.

**Steps**

1. Select **Plumbing** and enter `mUmBaI`.
2. Replace the city with `Delhi` while keeping the category.
3. Press **Reset filters** in the empty state.

**Expected** — One Mumbai plumber, then zero matches and a helpful message. Reset clears both controls and restores the list.

**Actual** — Passed. Only Arjun Mehta remained. Delhi showed “Showing 0 of 10 providers” and “No providers found”. Reset returned focus to the empty search field, selected All categories and restored ten cards.

## 5. Mobile layout and error recovery

**Preconditions** — Open the directory at 320 × 844 with the server running. Have browser request blocking available.

**Steps**

1. Check both labels and the card width. Enter `puNe`, select **Plumbing**, then press **Reset**.
2. Block only `*/api/providers*` in the browser’s network request blocking tool and reload the page.
3. Unblock that request and press **Try again**. To see the loading message, throttle the request before retrying. Restore normal network settings afterwards.

**Expected** — Readable controls and one column without sideways scrolling. Only Mohan Joshi matches. Reset restores ten. A failed request shows an error and retry loads the cards again.

**Actual** — Initially failed because the search hint and category label were clipped. [Bug report and fix](BUG_REPORT.md). On retest both fit, the page width was 320 px, and the filter and reset worked. Blocking the endpoint showed “Couldn’t load providers”. Pausing the retry showed “Loading providers…”. Releasing it restored all ten without another reload.
