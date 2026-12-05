---
title: "Cleaning up HubSpot before January: what to check first, and what to leave alone"
description: "Planning a January HubSpot cleanup? Check duplicates, stale deals and unexplained properties first, then fix in small batches you approve."
pubDate: 2026-12-15
draft: false
tags: ['HubSpot', 'RevOps', 'Audits']
category: 'HubSpot'
---

Before you change anything in HubSpot, take stock. Find the duplicates, the deals that stopped moving and the properties nobody can explain. Then fix them in small batches you look at before anything is applied. That order matters more than any single fix.

January is when a lot of teams decide the CRM needs a cleanup. New targets, new reports, maybe a new hire who has to live in it. I get the urge. I've also seen what a rushed cleanup leaves behind, so here is how I'd go about it.

## Why New Year cleanups go wrong

Most cleanups don't go wrong because someone fixed the wrong thing. They go wrong because someone fixed a lot of things at once, on a Friday, without a list.

Three mistakes I see over and over:

1. **Bulk edits without a record of what changed.** Someone updates 2,000 contacts from a filtered view. Two weeks later a report looks off and nobody can say what the old values were.
2. **Merges done in a hurry.** In HubSpot, a merge can't be undone. HubSpot's own help article says so. If the wrong record wins, you're splitting it back apart by hand.
3. **Deleting a property something still writes to.** A form, a workflow or an integration still uses it. The property disappears, and the next sync or submission quietly fails or recreates it.

None of these needs a big tool to avoid. They need a list first and small steps after.

## Step 1: take stock before you touch anything

Write down what's actually wrong before you decide what to fix. I look at three areas:

- **Data quality:** duplicates, records with no owner, contacts missing a lifecycle stage, companies with no domain.
- **Data model and pipelines:** stages that don't match how you actually sell, deals sitting in stages nobody uses, properties with no description.
- **Automation:** workflows that are off, workflows with no one enrolled, and anything that writes to the properties you plan to change.

You can do this by hand with saved views and a spreadsheet. [A scored audit](/writing/free-hubspot-audit-tool) gives you the same list in one place, ranked by what to fix first. Either way, the list is the point. You fix from the list, not from whatever you happen to notice.

If you inherited the portal, my [90-day HubSpot audit checklist](/writing/hubspot-audit-checklist-inherited-portal) walks through it phase by phase.

## On Starter or Pro? Here's what HubSpot gives you

A lot of cleanup advice assumes HubSpot Enterprise. HubSpot's newer Account Cleanup feature, which removes unused records, drafts, reports and turned-off workflows on a schedule, is Enterprise only. If you run a small team on Starter or Professional, this is what you have, according to HubSpot's own help pages (checked 1 December 2026):

| HubSpot tool | Starter | Professional |
|---|---|---|
| Data Model Health Check (unused properties, low fill rates, pipeline issues) | Yes | Yes |
| Data quality overview and property insights list | Yes | Yes |
| Automatic dedupe by email (contacts) and domain (companies) | Yes | Yes |
| Manage duplicates tool (review and merge pairs) | No | Yes, one pair at a time |
| Workflow health and unused workflows view | No | Yes |
| Account Cleanup | No | No |

Bulk merging, custom duplicate rules and property usage details need a Data Hub Professional or Enterprise subscription on top.

So on Starter, start with the Data Model Health Check and do duplicates and workflow reviews by hand. On Professional, add the Manage duplicates tool and the workflow health page. On either plan, the rest of this article is the part HubSpot leaves to you.

## Duplicates: decide which record wins before you merge

Duplicate contacts and companies are the most common thing people want to fix, and the one I'd be most careful with, because merges are permanent.

Before you merge anything, decide your rule for which record wins. For example:

- the record with an owner beats the one without
- the more advanced lifecycle stage wins
- the record with the most recent activity wins when the rest is equal

On Professional, HubSpot's Manage duplicates tool suggests the pairs. On Starter it isn't included, so build saved views by email domain and company name and compare them by hand.

Then review each pair against that rule. It's slower than merging everything HubSpot suggests, but every merge you make is one you can explain. Do them in batches, and keep a note of what you merged so you can trace it later. HubSpot keeps the merged record IDs on the record that survives, which helps.

## Stale open deals: the owner decides

A deal with a close date three months ago and no activity since isn't a forecast, it's noise. It still shows up in your pipeline total, though.

The fix is simple, but it isn't yours to make alone. Pull the list of open deals with a past close date and no recent activity, and send each owner theirs. For every deal they pick one of two things: close it as lost with a reason, or set a real close date and a next step.

What I wouldn't do is bulk close them all from a view. Some of those deals are alive in someone's inbox. A five-minute review by the owner saves you an awkward conversation in March.

## Properties nobody can explain: describe first, delete later

Every portal I've looked at has properties that nobody on the team can explain. The temptation is to delete them.

Do it in two passes instead:

1. **Write a description for every custom property you keep.** One line on what it holds and who uses it. If nobody can write that line, the property goes on a "maybe remove" list.
2. **Before removing anything on that list, check where it's used:** forms, workflows, lists, reports and integrations. If something still writes to it, leave it alone for now.

When you do remove a property, archive it rather than deleting it permanently. HubSpot keeps archived properties for 90 days, and you can restore them from the Archived tab in your property settings.

## Workflows that are off or empty: a person decides

Old workflows pile up. Some are off, some have nobody enrolled, some were built for a campaign that ended a year ago.

Make a list and decide each one in HubSpot yourself. Turning a workflow back on can send emails or change records you didn't expect, and deleting one removes the history of what it did. This is a judgment call for a person who knows the business, not something to automate.

## Fix in small batches you approve

Once you have the list and the decisions, much of the work is repetitive. That's why I built Fixer, the part of Portal Mend that applies fixes. It's in a limited beta, and I switch it on for each portal by hand. Today it can fill missing owners on deals, companies and tickets using a rule you set, move past-due close dates on open deals, and move contacts tied to a closed-won deal to Customer.

It works the way I'd want a careful admin to work:

- **Dry run first.** You see exactly which records would change and how, before anything is written.
- **You approve each batch.** Nothing changes in your portal unless you approve it.
- **Small batches.** Up to 500 records per run, so a mistake stays small.
- **Changes can be undone.** Fixer keeps a record of the values before each change.
- **It stays out of your automation and email.** It doesn't turn on workflows, and it never sends email from your HubSpot.

You don't need Fixer to follow this article. The same rules apply by hand: list first, decide, small batches, keep a record of the before values.

## What to leave alone until February

Not everything belongs in a January cleanup. I'd leave these for later:

- **Properties an integration owns or writes to.** Change them in the integration first, or not at all.
- **Pipeline stage changes in the middle of a quarter.** Moving or renaming stages changes your reports. Do it at a quarter boundary, with the team told in advance.
- **Anything you can't explain yet.** If you don't know why it's there, it goes on the list, not in the trash.

A cleanup that fixes a few things well beats one that touches everything and leaves you unsure what changed.

---

**Start with the list.** Portal Mend audits your HubSpot portal and gives you a scored report with a fix plan, ranked by what to fix first. Your first audit for each portal is free. Nothing changes in your portal unless you approve it.

[Run my free audit](https://audit.thejonmartin.com)

*Jon Martin*
