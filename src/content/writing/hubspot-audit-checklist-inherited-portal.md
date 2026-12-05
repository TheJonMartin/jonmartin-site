---
title: "HubSpot Audit Checklist: How to Audit a Portal You Inherited (90-Day Plan)"
description: "A 90-day HubSpot audit checklist for portals you inherited: what to check first, what to fix safely, and what never to automate."
pubDate: 2026-12-05
draft: false
tags: ['HubSpot', 'RevOps', 'Portal Mend']
category: 'HubSpot'
---

You inherited a HubSpot portal. Maybe the admin left, maybe you joined an agency client mid-project, maybe the portal simply grew for years while nobody owned it.

The first week is the same every time. You open the portal, nothing looks obviously broken, and you have no idea what is safe to touch.

After 11 years of looking at portals across B2B SaaS, services and manufacturing, I can tell you the problems repeat. This checklist is the order I would work in. It is split into three phases so you never change something before you understand it.

## Why inherited portals drift

A portal does not break. It drifts. Someone adds a property for one campaign and never removes it. A pipeline gets a new stage for a team that no longer exists. A super admin leaves two jobs ago and keeps their access. Paid seats stay assigned to people who stopped logging in.

None of this triggers an alert, and the invoice renews anyway. That is why an audit has to be deliberate.

## Days 1 to 30: look before you touch

For the first month, change nothing. Your only job is to find out what is there. (If you want the reasons behind this rule, I wrote them up in [Audit your HubSpot portal before you change anything](/writing/audit-your-hubspot-portal-before-you-change-anything).) Work through six areas.

### 1. Data model
- Properties nobody fills in, and properties that look like duplicates of each other
- Custom objects and whether anything still uses them
- Association labels that nobody understands anymore

### 2. Pipelines
- Do the deal and ticket stages match how your team actually works today?
- Are there stages no deal has moved through in months?

### 3. Data quality
- How complete are the key fields on contacts, companies, deals and tickets?
- Which required fields are filled with junk to get past a form?

### 4. People and access
- Owners and roles: who can do what?
- Super admins who should not be super admins
- Paid seats with no login in the last 90 days. HubSpot seats are a recurring cost, and this is often the fastest saving in the whole audit.

### 5. Security and limits
- Login activity and the audit-log summary
- Account limits you are close to

### 6. Marketing and automation (if your plan includes it)
- Lists, forms, emails and workflows: what is active, what is stale, what feeds what

Write down what you find. Do not fix it yet.

## Days 31 to 60: separate the safe cleanup from the business decisions

Now sort every finding into two groups.

**Safe and mechanical.** A property that is empty on every record, a label with a typo, a setting that is clearly wrong. These have a clear right answer.

**Needs a decision.** Merging duplicate properties, retiring a pipeline stage, removing access, changing what a field means. These touch how people work, so someone in the business has to say yes.

The mistake I see most often is treating the second group like the first. A cleanup that is technically correct can still break a report, a workflow or somebody's Monday morning.

## Days 61 to 90: approve, apply, verify

Apply changes in a fixed order:

1. Preview each change before it happens: what will be written, and where.
2. Get a named person to approve it.
3. Apply it.
4. Read the value back to confirm it is what you intended.
5. Keep a snapshot so you can restore the previous value if it is not.

If you do this by hand, keep a spreadsheet. If you use a tool, it should do these steps for you and never skip the approval.

## What should never happen without a person's yes

Some things are not worth the speed:

- Deleting or merging records
- Turning on workflows
- Sending email

These are hard or impossible to undo, and they affect real customers. A tool can suggest them. A named person should approve each one. An audit should leave you with a clear picture and a plan. It should not quietly rearrange your CRM.

## The agency and consultant angle

If you work with client portals, run the audit before the scoping call, not after. A quote is much easier to write when you know what is actually in the portal, and the client sees evidence instead of an opinion.

## Skip the spreadsheet

I turned this checklist into a HubSpot audit tool, Portal Mend: 51 automated checks, ending in a scored report and a 30/60/90 day plan. It reads your settings and counts records. Nothing changes in your portal unless you approve it.

Your first audit is free: **[Run my free audit](https://audit.thejonmartin.com)**. If you're comparing options first, see [Is there a free HubSpot audit tool?](/writing/free-hubspot-audit-tool)

If you then want the safe cleanup done, there is a separate step called Fixer. It's in a limited beta, and I switch it on for each portal by hand. It shows a preview of each change, waits for your approval, writes it, reads the value back, and keeps a snapshot so a change can be undone. Nothing is applied without your approval, and it does not turn on workflows or send email.

This is an independent HubSpot app. It is not made or endorsed by HubSpot.
