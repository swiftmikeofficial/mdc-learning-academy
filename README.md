# MDC Learning Academy admissions landing page

A lightweight Next.js landing page for collecting admission enquiries.

## Applicant flow

1. Applicant enters their full name, email address and chosen programme.
2. The website emails the admissions team with the applicant's details.
3. The applicant receives an acknowledgement that their enquiry was received.
4. The admissions team manually replies by email with the institute's bank-transfer details and payment instructions.
5. After the institute confirms payment and receives any required proof, staff manually email the application form to the applicant.

## No online payment gateway

This version does not use Paystack, Flutterwave, checkout pages, or automatic payment verification. Bank details are not displayed publicly and are not required to configure the website.

## Email setup

1. Create a Resend account and verify a sending domain.
2. Copy `.env.example` to `.env.local`.
3. Add your Resend API key.
4. Set `EMAIL_FROM` to an address on your verified domain.
5. Set `ADMISSIONS_EMAIL` to the institute's inbox.
6. Deploy and add the same environment variables to your hosting provider.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The supplied logo crop and the supplied application form PDF are in `public/`.
