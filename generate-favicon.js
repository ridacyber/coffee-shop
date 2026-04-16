import sharp from 'sharp';
import fs from 'fs-extra';
import { fileURLToPath } from 'url';
import path from 'path';
import toIco from 'to-ico';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function generateFavicon() {
  try {
    // Read the SVG file
    const svgBuffer = fs.readFileSync(path.join(__dirname, 'public', 'favicon.svg'));
    
    // Convert SVG to PNG (256x256 for quality)
    const pngBuffer = await sharp(svgBuffer)
      .resize(256, 256, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      })
      .png()
      .toBuffer();
    
    // Convert PNG to ICO
    const icoBuffer = await toIco(pngBuffer);
    
    // Save ICO file
    fs.writeFileSync(path.join(__dirname, 'public', 'favicon.ico'), icoBuffer);
    
    console.log('✓ favicon.ico generated successfully');
  } catch (error) {
    console.error('Error generating favicon:', error.message);
  }
}

generateFavicon();
