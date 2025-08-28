# BundlPay Demo Data

This directory contains CSV files with demo data for the BundlPay application.

## Files Included:

### 1. admin-users.csv
Contains 20 demo admin users with different roles and departments:
- Super Admin, Finance Admin, Operations Admin, IT Admin, etc.
- Includes contact information, permissions, and login status
- Realistic names, emails, and phone numbers

### 2. vendors.csv
Complete vendor database including:
- Major software companies (Microsoft, AWS, Google, etc.)
- Subscription services (Netflix, Spotify, Slack)
- Office suppliers and service providers
- Contact details, spending history, and ratings

### 3. bills.csv
Invoice and bill records featuring:
- Bills from various vendors with different statuses
- Realistic amounts and due dates
- Approval workflow tracking
- Category classifications

### 4. payments.csv
Payment transaction history including:
- Outgoing payments to vendors
- Incoming payments from clients
- Different payment methods (ACH, Wire, Credit Card)
- Transaction references and approval tracking

### 5. cards.csv
Corporate card management data:
- Physical and virtual cards
- Department assignments
- Spending limits and usage tracking
- Card holder information

### 6. insights.csv
Analytics and business intelligence metrics:
- Financial KPIs and spending trends
- Operational efficiency metrics
- Performance indicators
- Month-over-month comparisons

## Usage:
These CSV files can be imported into your database or used for testing the BundlPay application with realistic demo data.

## AI Webhook Integration:
The AI chatbot now connects to: `https://api.bundlpay.com/webhook/ai-chat`
- Sends user messages to the webhook
- Handles responses and errors gracefully
- Includes session tracking and user identification