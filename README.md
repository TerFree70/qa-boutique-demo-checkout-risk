# QA Boutique Demo: Checkout PR Risk

This repository is a small public demo showing how QA Boutique detects risky pull request areas before merge.

The demo focuses on a common SaaS scenario:

> A pull request adds checkout logic, but the implementation contains business-logic risks that normal syntax checks may not catch.

## Demo pull request

Demo PR:

`Demo: add checkout endpoint with pricing risk`

The PR adds this file:

```text
app/api/checkout/route.ts
```

The endpoint intentionally contains several common checkout and pricing risks:

* hardcoded plan
* hardcoded price
* hardcoded discount
* no request body parsing
* no parameter validation
* no related regression tests

## Step 1 — Free GitHub Action

First, the PR is scanned by the free **QA Boutique PR Risk Scanner** GitHub Action.

Marketplace Action:

https://github.com/marketplace/actions/qa-boutique-pr-risk-scanner

The free action is intentionally simple and safe:

* no AI
* no code upload
* no external API calls
* no write access
* read-only PR metadata and changed files only

It does not perform deep semantic code review.

Instead, it detects risky PR areas and writes a checklist-style report into the GitHub Actions Summary.

In this demo PR, the action flags:

* Billing / Pricing / Subscription risk
* Critical User Flow / UI Flow risk
* API / Backend Logic risk
* Missing test coverage signal

## Step 2 — QA Boutique AI review

Then the same PR is analyzed by QA Boutique.

QA Boutique goes deeper and identifies concrete business-logic risks:

1. The checkout endpoint returns a fixed `startup` plan, price `99`, and discount `0.2` regardless of user input.
2. The discount is embedded directly in the checkout URL without validation or server-side verification.
3. The endpoint ignores the POST request body entirely.
4. There is no plan lookup, price calculation, or parameter validation.
5. Regression tests should verify different plan selections, discount eligibility, invalid plans, and manipulated checkout URLs.

## Why this matters

A pull request can pass normal syntax checks and still break a critical business flow.

Examples:

* users may be charged the wrong price
* all users may receive the same hardcoded plan
* discount logic may be bypassed
* checkout URLs may be manipulated
* important regression tests may be missing

The free GitHub Action helps reviewers notice that a PR touches a risky area.

QA Boutique goes deeper and explains what could actually go wrong.

## Free Action vs QA Boutique

| Tool                        | Purpose                       | How it works                                                            |
| --------------------------- | ----------------------------- | ----------------------------------------------------------------------- |
| QA Boutique PR Risk Scanner | Lightweight PR risk awareness | Rule-based, read-only GitHub Action                                     |
| QA Boutique AI Review       | Deep PR analysis              | AI-powered review with concrete findings and suggested regression tests |

## Try it

Free GitHub Action:

https://github.com/marketplace/actions/qa-boutique-pr-risk-scanner

Free AI PR Audit:

https://qaboutique.com/#free-pr-audit

## Security note

The free GitHub Action does not send your code anywhere.

It only reads pull request metadata and changed files through GitHub Actions.

QA Boutique AI review is a separate deeper audit flow.
