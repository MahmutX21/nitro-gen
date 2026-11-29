(() => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  const uppercase = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lowercase = 'abcdefghjkmnpqrstuvwxyz';
  const MAX_CODES = 2500;
  const TOKEN_LENGTH = 24;
  const config = globalThis.MX_GEN_CONFIG || {};

  function resolvePrefix(candidate, fallback) {
    if (typeof candidate !== 'string') return fallback;
    const prefix = candidate.trim();
    return /^MX-TEST-[A-Z0-9]+(?:[-_.][A-Z0-9]+)*[-_.]?$/i.test(prefix) ? prefix : fallback;
  }

  const PROMO_PREFIX = resolvePrefix(config.PROMO_PREFIX, 'MX-TEST-PROMO-');
  const GIFT_PREFIX = resolvePrefix(config.GIFT_PREFIX, 'MX-TEST-GIFT-');
  let batchCodes = [];
  let generatedBatchKind = null;
  const toast = document.querySelector('#toast');
  const batchOutput = document.querySelector('#batch-output');
  const batchSummary = document.querySelector('#batch-summary');
  const copyBatchButton = document.querySelector('#copy-batch');
  const downloadBatchButton = document.querySelector('#download-batch');
  let toastTimer;

  function generateCodes(kind, count) {
    const entropy = new Uint32Array(count * TOKEN_LENGTH);
    if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
      // Web Crypto caps each getRandomValues request at 65,536 bytes.
      const chunkSize = 16_384; // Uint32 values = 65,536 bytes.
      for (let offset = 0; offset < entropy.length; offset += chunkSize) {
        globalThis.crypto.getRandomValues(entropy.subarray(offset, Math.min(offset + chunkSize, entropy.length)));
      }
    } else {
      // These are fictional test strings, so a non-cryptographic fallback is acceptable.
      for (let index = 0; index < entropy.length; index += 1) {
        entropy[index] = Math.floor(Math.random() * 0x100000000);
      }
    }

    const prefix = kind === 'promo' ? PROMO_PREFIX : GIFT_PREFIX;
    return Array.from({ length: count }, (_, row) => {
      const start = row * TOKEN_LENGTH;
      let token = '';
      for (let column = 0; column < TOKEN_LENGTH; column += 1) {
        token += alphabet[entropy[start + column] % alphabet.length];
      }
      // Keep every generated test token visibly mixed-case, even in the vanishingly rare single-case outcome.
      if (!/[a-z]/.test(token)) token = lowercase[entropy[start] % lowercase.length] + token.slice(1);
      if (!/[A-Z]/.test(token)) token = token[0] + uppercase[entropy[start + 1] % uppercase.length] + token.slice(2);
      return `${prefix}${token}`;
    });
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
  }

  async function copyCode(code) {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(code);
      notify('Kod panoya kopyalandı.');
    } catch {
      const field = document.createElement('textarea');
      field.value = code;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      notify(copied ? 'Kod panoya kopyalandı.' : 'Kopyalanamadı, listeyi elle seçebilirsin.');
    }
  }

  function generateBatch() {
    const kind = document.querySelector('#batch-kind').value;
    const quantityInput = document.querySelector('#batch-quantity');
    const quantity = Number(quantityInput.value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_CODES) {
      quantityInput.setCustomValidity('1 ile 2.500 arasında tam sayı gir.');
      quantityInput.reportValidity();
      quantityInput.focus();
      return;
    }
    quantityInput.setCustomValidity('');

    try {
      generatedBatchKind = kind;
      batchCodes = generateCodes(kind, quantity);
      batchOutput.value = batchCodes.join('\n');
      batchSummary.textContent = `> ${quantity.toLocaleString('tr-TR')} KOD HAZIR`;
      copyBatchButton.disabled = false;
      downloadBatchButton.disabled = false;
      notify(`${quantity.toLocaleString('tr-TR')} kod oluşturuldu.`);
    } catch (error) {
      batchCodes = [];
      batchOutput.value = '';
      batchSummary.textContent = '> GENERATION ERROR';
      copyBatchButton.disabled = true;
      downloadBatchButton.disabled = true;
      notify('Kodlar oluşturulamadı. Sayfayı yenileyip tekrar dene.');
      console.error('Code generation failed:', error);
    }
  }

  function downloadBatch() {
    if (!batchCodes.length) return;
    const file = new Blob([`${batchCodes.join('\n')}\n`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mx-free-nitro-gen-${generatedBatchKind}-${batchCodes.length}.txt`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('TXT dosyası indirildi.');
  }

  document.querySelector('#generate-batch').addEventListener('click', generateBatch);
  copyBatchButton.addEventListener('click', () => {
    if (batchCodes.length) copyCode(batchCodes.join('\n'));
  });
  downloadBatchButton.addEventListener('click', downloadBatch);
  document.querySelector('#batch-quantity').addEventListener('input', event => event.currentTarget.setCustomValidity(''));
})();
