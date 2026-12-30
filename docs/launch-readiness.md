# Launch readiness

## December 31 launch checklist

The client plans to upgrade Render on December 31. The project target is January 1, 2027 at 11:11, understood as morning IST. Confirm that time with the client if needed. Custom domain setup is outside this checklist.

### Before the first Render redeploy

- [ ] Check which release is running and identify any live enquiries, catalog changes, and uploads that need to carry over. Preserve the existing SQLite workspace and uploads together before upgrading, attaching a disk, or changing the storage path. The free service can lose local files on restart.
- [ ] Upgrade the existing Render web service, attach its persistent disk, and point `SPOORTHI_DATA_DIR` at the mount. Restore the saved data and confirm the expected records and photos are present. Follow the [deployment guide](deployment.md).

### Before confirming the launch

- [ ] Submit labelled enquiries through Spoorthy, Tejas, and furniture on the live site. Confirm all three arrive in the shared inbox with the right brand and selected furniture category. Upload a test image and verify an enquiry and the image survive an authorized restart. Keep a production backup and test restoring a copy separately.
- [ ] Recheck site health, the deployed release, `robots.txt`, `sitemap.xml`, and a project canonical URL. Watch for repeated timeouts or 502s. Configure uptime, server-error, and enquiry-failure alerts and confirm who receives them.
- [ ] Recheck mobile performance, keyboard navigation, and Telugu on the deployed build. The targeted local accessibility checks passed. A full WCAG 2.2 AA review and live Core Web Vitals remain open.
- [ ] Confirm approved business details and launch materials with the client. The live furniture catalog showed concepts with zero published pieces. The booking endpoint returned zero available slots. Confirm consultation hours only if the client wants booking available at launch.

### Verified on December 30

- Local lint, production build, and all 63 tests passed. Desktop and mobile browser checks covered both brands’ enquiries and consultations, and furniture enquiries retained their selected category. A local backup restored a test enquiry and uploaded image.
- The Vercel URL served both brands, the furniture pages, and a sitemap with 26 URLs. Direct Render requests initially timed out and its robots response blocked crawling. A later retry returned healthy responses for health, robots, and sitemap. The intermittent response still needs observation.
- The local release now requests each homepage's own script and styles alongside the initial page assets. The median mobile LCP in three throttled runs per homepage was about 2.9 seconds for both brands, above the 2.5-second target. Live user measurements remain pending.
- The approved npm production dependency audit initially reported two high-severity findings in the React Router dependency chain. After updating React Router to 7.18.5, the repeat audit reported zero known vulnerabilities in the production dependency set.
- Staff enquiry alerts and booking confirmation emails remain deferred. The three forms previously reached the live admin inbox.

## Features in the workspace

Open the shared admin workspace and select Settings.

- **Consultations and reviews** lets you set a shared weekly schedule in India Standard Time. Requests reserve a slot until the team confirms or cancels them in the enquiry inbox. Availability is off until enabled.
- **Approved planning rates** accepts minimum and maximum INR per sq.ft for each Spoorthi project type and scope. Approve rates for public display only after the business has supplied them. Unconfigured combinations remain in planning mode.
- **Client testimonials** supports draft reviews for each brand. Obtain the author’s permission and mark the review approved before it appears publicly.
- **Enquiries** shows both brands, with status, assigned team member, follow-up date, internal notes and consultation status. Check the workspace save status after editing.
- **Web Vitals** optionally collects aggregate LCP, INP and CLS by broad page group. It is off by default. The dashboard shows an approximate seven-day 75th percentile and sample counts. Aggregates are retained for 30 days.

Visitors can save and compare up to three projects per brand in their browser. The language switch translates key navigation and enquiry controls into Telugu. Long editorial copy and client-authored text still need translation and native review.

## Optional enquiry email

- **Verified in production.** Labelled test submissions from Spoorthy Infra, Tejas Interiors and the furniture collection appeared in the shared admin inbox. The furniture enquiry retained the selected category.
- **Deferred.** Confirm the alert recipient and verified Resend sender, configure the three notification variables on Render, and verify delivery with a labelled live test.

Configure `RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_FROM` and `ENQUIRY_NOTIFICATION_TO` in the server environment. The sender must be available to your email provider. Notifications include the brand and enquiry reference, with a link to the workspace. The full brief stays in the inbox. Failed deliveries are retried up to five times, five minutes apart. The workspace continues to receive enquiries when email is unconfigured.

## Hosting and verification

Use Node.js 24.13 or later and a single persistent host for the Node server. Keep the SQLite data directory and uploads on a persistent disk. Configure the public origin and storage as described in [server deployment](deployment.md). Static hosting alone cannot serve the workspace APIs.

```sh
npm run lint
npm test
npm run build
npm start
```

After deploying, check `/healthz`, submit a test enquiry for each brand, request a consultation, and confirm the entries and notification in the workspace. Check `/sitemap.xml` and `/robots.txt` on the public origin. Review server error logs and notification failure events, and connect an uptime monitor to `/healthz` when the domain is ready. If you enable Web Vitals collection, review the dashboard after enough visits have accumulated. Measurements describe initial document loads.

Check keyboard navigation, mobile layouts and translated forms on real devices. Measure Core Web Vitals on the deployed site and aim for LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1 at the 75th percentile. Complete a WCAG 2.2 AA accessibility review before launch.

## Business inputs still needed

- Approved business contact details, consultation hours and planning rates
- Genuine, permissioned testimonials, if available
- Real project descriptions, approved photos and project facts when ready
- Public domain, persistent hosting and notification sender and recipient

No real client projects, rates or testimonials are generated by this setup. Existing design studies remain labelled as concepts. Public deployment, real email delivery and a full accessibility audit require the live environment.
