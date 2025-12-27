import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, '../src/assets');

if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

const images = [
    { name: 'chicken-hero.jpg', url: 'https://images.squarespace-cdn.com/content/v1/5eec127a28b5895f7c4ca944/1592533942584-7WE13YAJ5BWFIXPIFYIU/IMG_2990.jpeg' },
    { name: 'menu-page-1.jpg', url: 'https://images.squarespace-cdn.com/content/v1/5eec127a28b5895f7c4ca944/4f36aee0-6c7d-42e9-a74f-f269744e8faa/First+Page.jpg' },
    { name: 'menu-page-2.jpg', url: 'https://images.squarespace-cdn.com/content/v1/5eec127a28b5895f7c4ca944/894f0a6a-5be9-4465-a1c4-282be1a2bd74/Second+Page.jpg' },
    { name: 'menu-back.jpg', url: 'https://images.squarespace-cdn.com/content/v1/5eec127a28b5895f7c4ca944/2c99eacb-af5e-4c1c-ad7b-327a5339370a/Back+of+Menu.jpg' },
    { name: 'menu-togo.jpg', url: 'https://images.squarespace-cdn.com/content/v1/5eec127a28b5895f7c4ca944/0883770f-b5b6-43e1-956c-9c3eb7cdcc26/To-Go.jpg' }
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode === 200) {
                res.pipe(fs.createWriteStream(filepath))
                    .on('error', reject)
                    .once('close', () => resolve(filepath));
            } else {
                res.resume();
                reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
            }
        });
    });
};

(async () => {
    console.log('Starting downloads...');
    for (const img of images) {
        try {
            const filepath = path.join(assetsDir, img.name);
            await downloadImage(img.url, filepath);
            console.log(`Downloaded ${img.name}`);
        } catch (e) {
            console.error(`Failed to download ${img.name}:`, e.message);
        }
    }
    console.log('All downloads finished.');
})();
