const sharp = require('sharp');
const path = require('path');

const inputLogo = path.join(__dirname, 'public', 'images', 'SajiloDigital.png');
const outputPath = path.join(__dirname, 'public', 'favicon.ico');

async function generateFavicon() {
  await sharp(inputLogo)
    .resize(48, 48, { fit: 'contain', background: { r: 79, g: 70, b: 229, alpha: 1 } })
    .png()
    .toFile(outputPath.replace('.ico', '.png'));
  console.log('Favicon generated as PNG (Next.js will serve it as favicon)');
}

generateFavicon().catch(console.error);
