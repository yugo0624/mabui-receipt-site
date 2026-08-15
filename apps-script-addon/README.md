# Mabui Receipt Organizer — Gmail Add-on

This is the free-release architecture for Mabui Receipt Organizer. It preserves the core workflow—saving supported receipt attachments to Year / Month folders in the user's Google Drive—without requesting inbox-wide Gmail access.

## User flow

1. Open a receipt or invoice email in Gmail.
2. Open Mabui Receipt Organizer from the Gmail side panel.
3. Select **Save attachments**.
4. Supported PDF, PNG, JPG, and JPEG attachments are saved to `Mabui Receipt Organizer / YYYY / YYYY-MM` in Google Drive.

Duplicate file content is detected with SHA-256 and MD5 hashes stored in private Drive `appProperties` on files created by the add-on.

## OAuth scopes

- `gmail.addons.execute` — run the add-on in Gmail.
- `gmail.addons.current.message.action` — temporarily read only the currently open message after the user presses the save button.
- `drive.file` — create and manage files and folders created by this add-on.

The add-on does not request `gmail.readonly`, does not search the mailbox, and does not create scheduled triggers.

Scope classification and CASA applicability must still be confirmed in the Google Cloud Console and with Google's verification team before public release.

## Create the Apps Script project

1. Create a new standalone Apps Script project connected to a new standard Google Cloud project.
2. Enable **Show `appsscript.json` manifest file in editor** in Project Settings.
3. Replace the default code and manifest with the files in this directory.
4. In **Services**, add the Drive API v3 advanced service.
5. In the linked Google Cloud project, enable the Drive API and Google Workspace Marketplace SDK.
6. Create a test deployment from **Deploy → Test deployments → Google Workspace Add-on**.
7. Install the test deployment and verify it in Gmail using a test account.

## Verification checklist

- The OAuth consent screen contains exactly the scopes in `appsscript.json`.
- No restricted scope appears in the Cloud Console Data Access table.
- Opening the add-on homepage does not read Gmail data.
- A message is read only after the user presses **Save attachments**.
- Unsupported and inline attachments are not saved.
- Repeating the action reports duplicates and creates no additional files.
- Files appear under the correct UTC Year / Month folders.
- The public privacy policy and terms match this user-initiated behavior.

## What changed from the original web app

Removed:

- Inbox-wide receipt/invoice search
- Initial 30-day scan
- Manual mailbox scan
- Weekly automatic scan
- Apps Script time trigger permission

Retained:

- Gmail receipt attachment workflow
- PDF / PNG / JPG / JPEG support
- Direct-to-user Google Drive storage
- Year / Month organization
- Duplicate content prevention
- No external application database
