/**
 * Mabui Receipt Organizer — Gmail Add-on edition
 *
 * Reads only the Gmail message that the user explicitly acts on. It never
 * searches the mailbox and does not create time-based triggers.
 */

const ADDON_CONFIG = Object.freeze({
  ROOT_FOLDER_NAME: 'Mabui Receipt Organizer',
  FOLDER_MIME_TYPE: 'application/vnd.google-apps.folder',
  MANAGED_PROPERTY: 'mabuiReceiptOrganizerManaged',
  ALLOWED_EXTENSIONS: ['pdf', 'png', 'jpg', 'jpeg'],
  GENERIC_FILE_NAMES: [
    'receipt.pdf',
    'invoice.pdf',
    'image.jpg',
    'image.jpeg',
    'image.png',
    'attachment.pdf',
    'document.pdf'
  ]
});

/** Shown when the add-on is opened without an active Gmail message. */
function onHomepage() {
  return buildInfoCard_(
    'Open a receipt email',
    'Open a Gmail message containing a PDF, PNG, JPG, or JPEG attachment, then open Mabui Receipt Organizer again.'
  );
}

/** Shown for any open Gmail message. No message data is read here. */
function onGmailMessageOpen() {
  const action = CardService.newAction()
    .setFunctionName('saveCurrentMessageAttachments');

  const button = CardService.newTextButton()
    .setText('Save attachments')
    .setTextButtonStyle(CardService.TextButtonStyle.FILLED)
    .setBackgroundColor('#1769e0')
    .setOnClickAction(action);

  const section = CardService.newCardSection()
    .addWidget(CardService.newTextParagraph().setText(
      'Save supported attachments from this message into Year / Month folders in your Google Drive.'
    ))
    .addWidget(button)
    .addWidget(CardService.newTextParagraph().setText(
      '<font color="#5d6b7e">Only this open message is accessed after you press the button. Your Gmail inbox is not searched.</font>'
    ));

  return CardService.newCardBuilder()
    .setHeader(buildHeader_('Receipt Organizer', 'Save the current message'))
    .addSection(section)
    .build();
}

/** User-initiated action that reads and saves attachments from one message. */
function saveCurrentMessageAttachments(event) {
  const lock = LockService.getUserLock();
  if (!lock.tryLock(5000)) {
    return notify_('Another save is already running. Please try again.');
  }

  try {
    const gmailEvent = event && event.gmail;
    if (!gmailEvent || !gmailEvent.accessToken || !gmailEvent.messageId) {
      return notify_('Open a Gmail message and try again.');
    }

    GmailApp.setCurrentMessageAccessToken(gmailEvent.accessToken);
    const message = GmailApp.getMessageById(gmailEvent.messageId);
    if (!message) return notify_('The current Gmail message could not be opened.');

    const receivedAt = message.getDate();
    const attachments = message.getAttachments({
      includeInlineImages: false,
      includeAttachments: true
    });
    const result = saveSupportedAttachments_(attachments, receivedAt);

    if (result.supported === 0) {
      return notify_('No supported PDF, PNG, JPG, or JPEG attachments were found.');
    }
    if (result.saved === 0 && result.duplicates > 0) {
      return notify_('All supported attachments were already saved.');
    }

    return notify_(
      'Saved ' + result.saved + ' file' + (result.saved === 1 ? '' : 's') +
      (result.duplicates ? '; skipped ' + result.duplicates + ' duplicate' + (result.duplicates === 1 ? '' : 's') : '') + '.'
    );
  } catch (error) {
    // Do not write message data, attachment names, IDs, or API responses to logs.
    console.error('[Mabui Receipt Organizer] The user-requested save action failed.');
    return notify_('Attachments could not be saved. Please try again.');
  } finally {
    lock.releaseLock();
  }
}

function saveSupportedAttachments_(attachments, receivedAt) {
  const result = { supported: 0, saved: 0, duplicates: 0 };
  const candidates = attachments.map(function (attachment) {
    const originalName = sanitizeFileName_(attachment.getName() || 'attachment');
    return {
      attachment: attachment,
      originalName: originalName,
      canonicalMimeType: supportedMimeType_(originalName, attachment.getContentType())
    };
  }).filter(function (candidate) {
    return Boolean(candidate.canonicalMimeType);
  });

  result.supported = candidates.length;
  if (!candidates.length) return result;

  const root = getOrCreateFolder_(null, ADDON_CONFIG.ROOT_FOLDER_NAME, 'root');
  const year = Utilities.formatDate(receivedAt, 'Etc/UTC', 'yyyy');
  const month = Utilities.formatDate(receivedAt, 'Etc/UTC', 'yyyy-MM');
  const yearFolder = getOrCreateFolder_(root.id, year, 'year');
  const monthFolder = getOrCreateFolder_(yearFolder.id, month, 'month');

  candidates.forEach(function (candidate) {
    const attachment = candidate.attachment;
    const originalName = candidate.originalName;
    const canonicalMimeType = candidate.canonicalMimeType;
    const bytes = attachment.getBytes();
    if (!bytes.length) return;

    const sha256 = digestHex_(Utilities.DigestAlgorithm.SHA_256, bytes);
    const md5 = digestHex_(Utilities.DigestAlgorithm.MD5, bytes);
    if (managedFileExistsForContent_(sha256, md5)) {
      result.duplicates++;
      return;
    }

    const baseName = isGenericFileName_(originalName)
      ? Utilities.formatDate(receivedAt, 'Etc/UTC', 'yyyy-MM-dd') + '_' + originalName
      : originalName;
    const finalName = uniqueFileName_(monthFolder.id, baseName);
    const blob = Utilities.newBlob(bytes, canonicalMimeType, finalName);

    Drive.Files.create({
      name: finalName,
      mimeType: canonicalMimeType,
      parents: [monthFolder.id],
      appProperties: {
        contentSha256: sha256,
        contentMd5: md5,
        sourceReceivedAt: receivedAt.toISOString(),
        mabuiReceiptOrganizerManaged: 'true'
      }
    }, blob, { fields: 'id,name' });

    result.saved++;
  });

  return result;
}

function getOrCreateFolder_(parentId, name, folderType) {
  const query = [
    "mimeType = '" + ADDON_CONFIG.FOLDER_MIME_TYPE + "'",
    "name = '" + escapeDriveQuery_(name) + "'",
    'trashed = false',
    "appProperties has { key='" + ADDON_CONFIG.MANAGED_PROPERTY + "' and value='true' }",
    "appProperties has { key='folderType' and value='" + folderType + "' }"
  ];
  if (parentId) query.push("'" + escapeDriveQuery_(parentId) + "' in parents");

  const existing = Drive.Files.list({
    q: query.join(' and '),
    spaces: 'drive',
    pageSize: 1,
    fields: 'files(id,name)'
  });
  if (existing.files && existing.files.length) return existing.files[0];

  const metadata = {
    name: name,
    mimeType: ADDON_CONFIG.FOLDER_MIME_TYPE,
    appProperties: {
      mabuiReceiptOrganizerManaged: 'true',
      folderType: folderType
    }
  };
  if (parentId) metadata.parents = [parentId];
  return Drive.Files.create(metadata, { fields: 'id,name' });
}

function managedFileExistsForContent_(sha256, md5) {
  const query = [
    'trashed = false',
    "appProperties has { key='" + ADDON_CONFIG.MANAGED_PROPERTY + "' and value='true' }",
    "(appProperties has { key='contentSha256' and value='" + escapeDriveQuery_(sha256) + "' } or " +
      "appProperties has { key='contentMd5' and value='" + escapeDriveQuery_(md5) + "' })"
  ].join(' and ');
  const response = Drive.Files.list({
    q: query,
    spaces: 'drive',
    pageSize: 1,
    fields: 'files(id)'
  });
  return Boolean(response.files && response.files.length);
}

function uniqueFileName_(parentId, requestedName) {
  const dot = requestedName.lastIndexOf('.');
  const stem = dot > 0 ? requestedName.substring(0, dot) : requestedName;
  const extension = dot > 0 ? requestedName.substring(dot) : '';
  let candidate = requestedName;
  let suffix = 2;

  while (fileNameExists_(parentId, candidate)) {
    candidate = stem + ' (' + suffix + ')' + extension;
    suffix++;
  }
  return candidate;
}

function fileNameExists_(parentId, name) {
  const response = Drive.Files.list({
    q: [
      "'" + escapeDriveQuery_(parentId) + "' in parents",
      "name = '" + escapeDriveQuery_(name) + "'",
      'trashed = false'
    ].join(' and '),
    spaces: 'drive',
    pageSize: 1,
    fields: 'files(id)'
  });
  return Boolean(response.files && response.files.length);
}

function supportedMimeType_(filename, reportedMimeType) {
  const match = String(filename || '').toLowerCase().match(/\.([a-z0-9]+)$/);
  if (!match || ADDON_CONFIG.ALLOWED_EXTENSIONS.indexOf(match[1]) === -1) return '';
  const extension = match[1];
  const mimeType = String(reportedMimeType || '').split(';')[0].trim().toLowerCase();
  const generic = ['', 'application/octet-stream', 'binary/octet-stream'];

  if (extension === 'pdf' && ['application/pdf', 'application/x-pdf'].concat(generic).indexOf(mimeType) !== -1) {
    return 'application/pdf';
  }
  if (extension === 'png' && ['image/png'].concat(generic).indexOf(mimeType) !== -1) {
    return 'image/png';
  }
  if ((extension === 'jpg' || extension === 'jpeg') && ['image/jpeg', 'image/jpg'].concat(generic).indexOf(mimeType) !== -1) {
    return 'image/jpeg';
  }
  return '';
}

function digestHex_(algorithm, bytes) {
  return Utilities.computeDigest(algorithm, bytes).map(function (value) {
    const normalized = value < 0 ? value + 256 : value;
    return ('0' + normalized.toString(16)).slice(-2);
  }).join('');
}

function sanitizeFileName_(name) {
  const cleaned = String(name || 'attachment')
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
  return (cleaned || 'attachment').substring(0, 180);
}

function isGenericFileName_(name) {
  return ADDON_CONFIG.GENERIC_FILE_NAMES.indexOf(String(name).toLowerCase()) !== -1;
}

function escapeDriveQuery_(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function buildHeader_(title, subtitle) {
  return CardService.newCardHeader().setTitle(title).setSubtitle(subtitle);
}

function buildInfoCard_(title, message) {
  return CardService.newCardBuilder()
    .setHeader(buildHeader_(title, 'Mabui Find'))
    .addSection(CardService.newCardSection()
      .addWidget(CardService.newTextParagraph().setText(message))
      .addWidget(CardService.newTextParagraph().setText(
        '<font color="#5d6b7e">No inbox-wide access. No background scans. Files are saved directly to your Google Drive.</font>'
      )))
    .build();
}

function notify_(message) {
  return CardService.newActionResponseBuilder()
    .setNotification(CardService.newNotification().setText(message))
    .build();
}
