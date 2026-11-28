const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = 'D:\\Users\\user\\qr';

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generateQRCodes() {
  const options = {
    errorCorrectionLevel: 'H',
    type: 'png',
    quality: 1,
    margin: 2,
    width: 1200,
    color: {
      dark: '#2D1E17',  // Qahva rangi
      light: '#FFFFFF'
    }
  };

  // 1. Asosiy Menyu QR kodi
  const mainUrl = 'https://cafe-safia.surge.sh';
  const mainPath = path.join(OUTPUT_DIR, 'Cafe-Safia-Asosiy-Menyu-QR.png');
  await QRCode.toFile(mainPath, mainUrl, options);
  console.log(`Yaratildi: ${mainPath}`);

  console.log('Barcha QR kodlar muvaffaqiyatli saqlandi!');
}

generateQRCodes().catch(err => {
  console.error('Xatolik:', err);
  process.exit(1);
});
