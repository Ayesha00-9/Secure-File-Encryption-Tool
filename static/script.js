const fileInput = document.getElementById('fileInput');
const passwordInput = document.getElementById('password');
const status = document.getElementById('status');
const downloadLink = document.getElementById('downloadLink');

async function encryptAndUpload() {
  const file = fileInput.files[0];
  const password = passwordInput.value;

  if (!file || !password) {
    status.textContent = 'Please select a file and enter a password.';
    console.log('Validation failed: Missing file or password');
    return;
  }

  // Check Web Crypto API support
  if (!window.crypto || !crypto.subtle) {
    status.textContent = 'Encryption not supported in this browser.';
    console.error('Web Crypto API not available');
    return;
  }

  status.textContent = 'Encrypting file...';
  console.log('Starting encryption for file:', file.name, 'Size:', file.size, 'bytes');
  try {
    const encryptedData = await encryptFile(file, password);
    if (!encryptedData || encryptedData.length === 0) {
      throw new Error('Encryption produced no data');
    }
    console.log('Encryption successful, encrypted data size:', encryptedData.length, 'bytes');
    const formData = new FormData();
    formData.append('file', new Blob([encryptedData]), `${file.name}.enc`);
    console.log('FormData prepared, file size:', (await new Blob([encryptedData]).size), 'bytes');

    console.log('Sending file to /upload');
    const response = await fetch('/upload', {
      method: 'POST',
      body: formData
    });

    console.log('Server response:', response.status, response.statusText);
    if (response.ok) {
      const data = await response.json();
      console.log('Response data:', data);
      if (data.filename) {
        status.textContent = 'File encrypted and uploaded successfully!';
        downloadLink.href = `/download/${data.filename}`;
        downloadLink.download = data.filename;
        downloadLink.style.display = 'block';
      } else {
        status.textContent = 'Upload successful but no filename received.';
        console.warn('No filename in response:', data);
      }
    } else {
      const errorText = await response.text();
      status.textContent = `Upload failed: ${errorText}`;
      console.error('Upload failed:', errorText);
    }
  } catch (error) {
    status.textContent = 'Error: ' + error.message;
    console.error('Error during upload process:', error);
  }
}

async function encryptFile(file, password) {
  console.log('Encrypting file data...');
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: crypto.getRandomValues(new Uint8Array(16)),
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-CBC', length: 256 },
    false,
    ['encrypt']
  );

  const iv = crypto.getRandomValues(new Uint8Array(16));
  const data = await file.arrayBuffer();
  console.log('Original file data length:', data.byteLength);
  try {
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-CBC', iv },
      key,
      data
    );
    return new Uint8Array([...iv, ...new Uint8Array(encrypted)]);
  } catch (e) {
    console.error('Encryption error:', e);
    throw e;
  }
}

fileInput.addEventListener('change', () => {
  status.textContent = '';
  downloadLink.style.display = 'none';
  console.log('File selected:', fileInput.files[0]?.name, 'Size:', fileInput.files[0]?.size, 'bytes');
});