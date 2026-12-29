---
name: "email-and-application-creator-any-topic"
description: "Automatically researches official contacts, guidelines, or relevant details for ANY topic (banks, telecom, government, police/department leave applications, business, client outreach, tech support, or general complaints/requests) and drafts ultra-detailed, bilingual (English + Hindi) professional emails or official applications in two separate copy-friendly Markdown code blocks. Use whenever the user asks to write or create an email or application on any topic."
---

# Auto-Research Email Drafter

## Overview
This skill eliminates the need to repeatedly explain email requirements. Whenever the user asks to draft an email to any bank, company, or service provider (even with a short prompt), automatically execute the full workflow below.

## Mandatory Workflow

### 1. Auto-Research Official Contacts
Before drafting the email, use `search_web` (when available) to verify and gather:
- **Primary Customer Care Email ID**
- **Dedicated Department Email IDs** (e.g., lost/stolen card, chargeback/dispute, closure, grievance)
- **Escalation Matrix**:
  - Level 1: Nodal Officer email
  - Level 2: Principal Nodal Officer email
  - Level 3: Customer Service Head / Appellate Authority email
- **Helpline Numbers & Timings** (Toll-free and chargeable numbers)
- **SMS / Callback / Official WhatsApp Channels**
- **Online Ticket / Portal URL**

### 2. Ultra-Detailed & Bilingual Email Drafting
Draft the email in **both English and Hindi**, always placing them in **two separate** Markdown code blocks (one for English, one for Hindi) so the user can copy either one independently. Every email MUST include:
- Clear `To:` and `Subject:` lines
- Polite, firm, and professional salutation
- Exact issue description and request for root-cause explanation
- Explicit request to **register a formal Service Ticket / Complaint Reference Number**
- Explicit request for an **urgent Callback** on the user's registered mobile number
- Structured `My Details` / `मेरा विवरण` placeholders (`[Full Name]`, `[Registered Mobile Number]`, `[Last 4 Digits / Account Reference]`)
- Security reminder: **Never include full card number, CVV, PIN, or OTP**—only the last 4 digits.

### 3. Copy-Friendly Formatting (Mobile-First)
- Always wrap the ready-to-send email(s) inside standard Markdown `text` code blocks (` ```text `) so the user gets a 1-tap **Copy** button.
- Wrap lines at **~40–50 characters** so the entire text is readable on mobile screens without horizontal scrolling.
- Avoid heavy Markdown symbols (`#`, `**`) inside the copyable email body if the user intends to paste it into WhatsApp or plain-text email clients.

### 4. Output Structure
1. **Official Contact Directory**: Primary email, department emails, escalation emails, helpline numbers, and callback SMS/WhatsApp details.
2. **Subject Line Options**: Provide 2–3 impactful subject line choices when helpful.
3. **Two Separate Copy-Ready Emails / Applications**:
   - **Option 1: English** inside its own ` ```text ` code block (~40–50 char wrapped lines).
   - **Option 2: Hindi** inside its own separate ` ```text ` code block (~40–50 char wrapped lines).
   - Automatically adapt **Tone** (Polite, Strict/Legal, or Follow-up Reminder) based on the user's situation.
4. **Required Documents Checklist**: List any supporting documents to attach (e.g., ID proof, receipts, medical certificate, previous ticket ID).
5. **Short WhatsApp / SMS Version**: A crisp 2–3 line summary message ready for quick WhatsApp or SMS follow-ups.
6. **Next Steps, Follow-up & Official Portals**: What to do if no response arrives within 3–4 working days (e.g., ready-to-forward Follow-up for Level 1 Nodal Officer, plus official grievance portal links like RBI Ombudsman, National Consumer Helpline, or CPGRAMS when relevant).

## Usage Examples (English & Hindi)
- **English:** "Run email and application creator any topic for me"
- **Hindi / Hinglish:** "Mere liye email and application creator any topic chalao"
