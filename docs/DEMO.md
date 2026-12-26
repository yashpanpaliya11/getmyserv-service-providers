# Personal demo checklist

## Postman screenshots

- [ ] Run `npm run dev`. Use the Postman desktop app so the request reaches the local server.
- [ ] Create an HTTP request with **GET** and `http://127.0.0.1:3000/api/providers`. Use **No Auth** and no query parameters or request body.
- [ ] Press **Send**. Check for **200 OK** and a JSON array. Verify that it has ten objects, with IDs 1 through 10.
- [ ] Capture the method, full URL, status and top of the formatted response with the first object expanded.
- [ ] Capture the full set of ten records. Collapse individual objects inside the expanded array if helpful, or take overlapping screenshots as you scroll. Include the last object with ID 10 and the closing bracket.
- [ ] Keep unrelated tabs and private workspace details out of the frame. Use only screenshots of your own live response.

For an optional count check, use [Postman’s **Scripts → Post-response** tab](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/), add this snippet and send again. A screenshot of **Test Results** can accompany the response screenshots.

```js
pm.test("GET returns 10 providers", () => {
  pm.response.to.have.status(200);
  pm.expect(pm.response.json()).to.be.an("array").with.lengthOf(10);
});
```

## Three-minute recording outline

Use your own words after reviewing the code. Have the app, Postman request, editor and terminal ready before starting.

| Time | Show and explain |
| --- | --- |
| 0:00–0:25 | Start on the directory. Point out the ten fictional providers, initials and card fields. Narrow the window to show one column. |
| 0:25–1:00 | Search for `MuMbAi` to get three results. Choose Plumbing to keep only Arjun Mehta. Replace the city with Delhi, show the empty state and reset. |
| 1:00–1:40 | Send the GET request in Postman. Show the status and array. Open the route and explain how it reads the JSON file and handles errors. Point out the browser fetch and combined filter in `Directory.tsx`. |
| 1:40–2:10 | Open `sql/providers.sql`. Run the README command. Explain why Mumbai has three rows and how the five counts add up to ten. |
| 2:10–2:45 | Walk through the five cases in `docs/TESTING.md`. Show the 320 px layout and explain the clipped labels, the CSS fix and the blocked-request retry check. |
| 2:45–3:00 | Summarize what you personally verified and what AI helped with. Mention the read-only sample data and finish on the working list. |
