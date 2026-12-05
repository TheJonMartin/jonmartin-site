---
title: "Audit your HubSpot portal before you change anything"
description: "Inherited a messy HubSpot portal? Check who has Super Admin, look before you touch anything, rank what to fix, then run a free audit."
pubDate: 2026-12-01
draft: false
tags: ['HubSpot', 'RevOps', 'Audits']
category: 'HubSpot'
---

You just inherited a HubSpot portal. Or the portal has been yours for years and the reports stopped adding up. Either way you probably want to start fixing things today.

Don't. Look first. I've worked in HubSpot for 11 years, and the most expensive mistakes I see are fixes made before anyone understood what was there: a property deleted that a form depended on, a workflow switched off that sent a renewal notice, a "duplicate" merged that was really two different people.

This guide is the order I'd work in. It's written for founders and ops, marketing or sales managers at small B2B companies who run HubSpot without a dedicated admin.

## 1. Why audit before you touch anything

An audit is just a list of what exists, what's broken and what it costs you, written down before you change it. Three reasons to do it first:

- **You can't undo what you can't see.** Most HubSpot objects reference each other. A property sits in forms, lists, workflows and reports. Delete it and four things break quietly.
- **You need a baseline.** If you don't write down today's numbers, you can't show that cleanup helped. Count contacts, deals, workflows, custom properties and users before you start.
- **Not everything wrong is urgent.** A portal usually has dozens of small problems and two or three that matter. An audit tells you which are which.

So the rule for week one: look at everything, change nothing.

## 2. Find out who owns the portal

Start with people, not data. Go to Settings, then Users & Teams, and sort by permission level.

- **Count your Super Admins.** Super Admins can change anything, including billing, users and integrations. In a 20-person company, two or three is normal. Eight is a problem.
- **Spot the ghosts.** Look for former employees, agency logins and contractors who still have access.
- **Find out who is accountable.** Someone should own the portal: who approves new properties, who can build workflows, who answers when it breaks. If the answer is "nobody", write that down. It's your most important finding.
- **Check for at least one backup Super Admin** you actually know. Don't lock yourself into one person's login.

Then look at connected apps and private apps under Settings, then Integrations. Note what is connected, who set it up and whether anyone still uses it.

## 3. What to check

Work through these areas one at a time and keep a simple sheet: what you found, how bad it is, who it affects. (For a phase-by-phase version, see my [90-day HubSpot audit checklist for an inherited portal](/writing/hubspot-audit-checklist-inherited-portal).)

### Data model and properties

- How many custom properties exist? How many have no description, or look like duplicates of each other ("Lead Source", "Source", "Original source 2")?
- Which properties are empty on nearly every record?
- Do your pipelines and stages match how the team sells today, or how it sold three years ago?
- Are lifecycle stage and lead status used consistently?

### Data quality

- **Duplicate contacts and companies.** Use HubSpot's Manage duplicates tool if you're on Professional or Enterprise, and spot-check by email domain and company name. Note them. Don't merge yet.
- **Stale deals.** Open deals with a close date in the past, or no activity for months, inflate your pipeline and wreck forecasts.
- **Missing owners.** Contacts, companies and deals with no owner usually mean no follow-up.
- **Missing key fields.** Fill rates for email, company, lifecycle stage and deal amount tell you whether reports can be trusted at all.

### Automation

- List every workflow with its status, last edit and enrollment count.
- Look for workflows that are off but still referenced, on but enrolling nobody, or on and enrolling everybody.
- Check for two workflows that do the same job and fight each other.
- Check that anything emailing customers still points at the right sender and content.

### Integrations

- Which tools sync with HubSpot (billing, forms, calendar, email, ads)?
- Which syncs are one-way, which are two-way, and which overwrite your data?
- Are any connected through a former employee's login?

### Security and governance

- Super Admin count and inactive users (from step 2).
- Who can export data, delete records or edit properties?
- Legacy private apps and API keys nobody can explain.

### Unused assets

- Old forms, lists, sequences, templates and reports. They don't hurt on their own, but they hide the things that matter and make the portal hard to learn.

You can do all of this by hand. It takes most people a few focused days in a portal of moderate size. Keep every note.

## 4. How to rank what to fix first

You'll end up with a long list. Rank each item on three questions:

1. **Does it cost money or customers today?** A broken lead-routing workflow or a billing sync that overwrites data goes first.
2. **Is it risky to leave alone?** Extra Super Admins and orphaned integrations are low effort and reduce real exposure.
3. **Is it safe and easy to fix?** Descriptions on properties, naming, owner assignment. These are quick wins that build trust.

Do the risky, destructive stuff (merging, deleting, switching off workflows) last, and only after you've taken a backup or export and told the people who use the data. A simple plan:

- **First 30 days:** access, ownership, quick wins, anything losing leads or money.
- **Days 31-60:** data quality.
- **Days 61-90:** properties, workflows, unused assets, and written rules.

## 5. The easy path: run the free Portal Mend audit

I built Portal Mend because I got tired of doing this by hand for small teams who didn't have anyone to do it. It runs the checks above for you.

How it works:

- You start the free audit and go through HubSpot's normal install screen. The person installing needs permission to install apps from the HubSpot Marketplace.
- It runs 51 automated checks across your data model, data quality, governance and security, automation, integrations and limits.
- You get a scored report and a prioritized fix plan, laid out as a 30/60/90 day plan like the one above.
- The audit scans and reports. **Nothing changes in your portal unless you approve it.**
- Your first audit is free.

It won't replace judgment. You still decide what matters for your business. But it turns days of clicking around into a report that gives you the baseline from section 1.

**[Run my free audit](https://audit.thejonmartin.com)**

## FAQ

### What is a HubSpot audit?

A HubSpot audit is a review of your portal's setup and data: users and permissions, properties, pipelines, workflows, integrations and data quality. The goal is a written list of what is broken, what is risky and what to fix first.

### How do I audit a HubSpot portal I inherited?

Start with people: check who has Super Admin and who owns the portal. Then review properties, data quality, workflows, integrations and security, and write down what you find without changing anything. Rank the findings, then fix in order: urgent and safe first, destructive last.

### Should I fix things while I audit?

No. Audit first, fix second. HubSpot objects depend on each other, so deleting or merging before you know what uses them can break forms, workflows and reports.

### How many Super Admins should a HubSpot portal have?

There's no official number, but fewer is better. Small teams usually need two or three, including a backup. Remove former employees, agency logins and anyone who doesn't need to change billing, users or integrations.

### How do I find duplicate contacts in HubSpot?

Use HubSpot's Manage duplicates tool if you're on Professional or Enterprise, and spot-check by email address and company domain. Review duplicates before merging: two records with similar names can be two different people.

### How long does a HubSpot audit take?

By hand, a few focused days for a small portal, longer for a large one. With an automated audit like Portal Mend, you install it and get your report after the audit runs.

### Is the Portal Mend audit really free?

Yes, your first audit is free. Nothing changes in your portal unless you approve it.

*Jon Martin*

<script type="application/ld+json">
{
 "@context": "https://schema.org",
 "@type": "FAQPage",
 "mainEntity": [
  {
   "@type": "Question",
   "name": "What is a HubSpot audit?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "A HubSpot audit is a review of your portal's setup and data: users and permissions, properties, pipelines, workflows, integrations and data quality. The goal is a written list of what is broken, what is risky and what to fix first."
   }
  },
  {
   "@type": "Question",
   "name": "How do I audit a HubSpot portal I inherited?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "Start with people: check who has Super Admin and who owns the portal. Then review properties, data quality, workflows, integrations and security, and write down what you find without changing anything. Rank the findings, then fix in order: urgent and safe first, destructive last."
   }
  },
  {
   "@type": "Question",
   "name": "Should I fix things while I audit?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "No. Audit first, fix second. HubSpot objects depend on each other, so deleting or merging before you know what uses them can break forms, workflows and reports."
   }
  },
  {
   "@type": "Question",
   "name": "How many Super Admins should a HubSpot portal have?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "There is no official number, but fewer is better. Small teams usually need two or three, including a backup. Remove former employees, agency logins and anyone who does not need to change billing, users or integrations."
   }
  },
  {
   "@type": "Question",
   "name": "How do I find duplicate contacts in HubSpot?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "Use HubSpot's Manage duplicates tool if you're on Professional or Enterprise, and spot-check by email address and company domain. Review duplicates before merging: two records with similar names can be two different people."
   }
  },
  {
   "@type": "Question",
   "name": "How long does a HubSpot audit take?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "By hand, a few focused days for a small portal, longer for a large one. With an automated audit like Portal Mend, you install it and get your report after the audit runs."
   }
  },
  {
   "@type": "Question",
   "name": "Is the Portal Mend audit really free?",
   "acceptedAnswer": {
    "@type": "Answer",
    "text": "Yes, your first audit is free. Nothing changes in your portal unless you approve it."
   }
  }
 ]
}
</script>
