# Playwright + TypeScript Tests

UI and API test automation practice project, run on two public demo applications:

- **UI:** [Sauce Demo](https://www.saucedemo.com), an online shop
- **API:** [Restful Booker](https://restful-booker.herokuapp.com), a hotel booking API

## What is tested

| Area | Tests |
|---|---|
| Login | Valid login, four invalid logins (data-driven), access without signing in |
| Shopping | Sorting by price, cart badge, full order with total check, required postal code |
| Booking API | Create and read, partial update, delete, update rejected without a token |

## Structure

```
pages/       Page Object Model classes
fixtures/    Custom fixtures, such as an already signed-in products page
tests/ui/    Browser tests
tests/api/   API tests
.github/     GitHub Actions workflow
```

## Run it

Needs Node.js. Locally, the UI tests use the installed Microsoft Edge browser.

```
npm ci
npm test            # everything
npm run test:ui     # UI only
npm run test:api    # API only
npm run report      # open the HTML report
```

GitHub Actions runs the UI and API tests in parallel on every push to `main` and every pull request.

The usernames and passwords in the code are the public demo ones published by these practice sites.
