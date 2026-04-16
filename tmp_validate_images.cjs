const https = require('https');
const urls = [
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1532577020698-3b8af5f1b375?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1505253219692-8252766f0f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1541592106381-1473b5d4c7c0?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1467126629860-796733ee3d86?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1558021212-51b6b3580175?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1511537190424-bbbab87ac5d1?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80',
];
(async () => {
  for (const url of urls) {
    await new Promise((resolve) => {
      const req = https.request(url, { method: 'HEAD' }, (res) => {
        console.log(url, res.statusCode);
        resolve();
      });
      req.on('error', (e) => {
        console.log(url, 'ERR', e.message);
        resolve();
      });
      req.end();
    });
  }
})();
