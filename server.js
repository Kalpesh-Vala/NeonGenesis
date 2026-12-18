import {staticServer} from './server/static.js'
const port = Number(process.env.PORT || process.argv[2] || 3000);
staticServer().listen(port, () => console.log('Neon Genesis • http://localhost:' + port));
