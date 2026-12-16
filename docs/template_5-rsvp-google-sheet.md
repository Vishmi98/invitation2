# Template 5 RSVP replies in Google Sheets

The Autumn Vow RSVP form posts through a Google Apps Script web app. Replies include the guest name, attendance,
number of places, optional invited-as name, and submission time.

## Configure the invitation

In the deployed environment, set:

- `TEMPLATE_5_RSVP_WEBHOOK_URL` to the Apps Script web app URL ending in `/exec`.
- `TEMPLATE_5_RSVP_WEBHOOK_SECRET` to the same private secret configured in the script.

Deploy the script so it can be reached by anyone with the link, and keep the secret private. The app confirms a reply
only after the script returns JSON containing `"ok": true`.

The script should append these columns to the spreadsheet, in order:

| Submitted at | Name | Attending | Guests | Invited as |
|---|---|---|---:|---|
| ISO timestamp | Guest's name | `yes` or `no` | Number of guests | Link name or blank |

The access-code lock also applies to RSVP submissions. A browser must have an active session for `template_5`.
