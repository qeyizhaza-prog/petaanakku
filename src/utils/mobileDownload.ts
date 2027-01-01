export interface SaveFileResult {
  method: 'download' | 'share' | 'opened';
  blobUrl: string;
  filename: string;
}

function isMobileBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile|SamsungBrowser|MiuiBrowser/i.test(
    navigator.userAgent
  );
}

function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

/**
 * Universal file saver for Android Chrome, iOS Safari, Samsung/MIUI browsers, and Desktop.
 * Uses Blob URL (avoids data-URL size limits), appends anchor to DOM, and supports
 * Web Share API on mobile devices where direct download is restricted.
 */
export async function saveOrShareBlob(
  blob: Blob,
  filename: string,
  mimeType: string,
  preferShareOnMobile = false
): Promise<SaveFileResult> {
  const file = new File([blob], filename, { type: mimeType });
  const blobUrl = URL.createObjectURL(blob);

  // On iOS Safari or when user explicitly taps Share, Web Share API with files
  // gives the cleanest native "Save to Files / Save Image / WhatsApp" sheet.
  if (
    (preferShareOnMobile || isIOS()) &&
    isMobileBrowser() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function'
  ) {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: filename,
        });
        return { method: 'share', blobUrl, filename };
      }
    } catch (err) {
      // User cancelled share or share failed — fall through to anchor download
      if (err instanceof Error && err.name === 'AbortError') {
        return { method: 'share', blobUrl, filename };
      }
    }
  }

  // Standard DOM-attached Blob anchor download (works on Desktop + Android Chrome)
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
  }, 500);

  // iOS Safari fallback if Web Share wasn't available (e.g. plain HTTP LAN)
  if (isIOS()) {
    window.open(blobUrl, '_blank', 'noopener,noreferrer');
    return { method: 'opened', blobUrl, filename };
  }

  return { method: 'download', blobUrl, filename };
}
