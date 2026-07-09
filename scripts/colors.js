const getImageColors = require('get-image-colors');
const path = require('path');

async function getColors(imagePath) {
    try {
        const absolutePath = path.resolve(imagePath);
        
        const palette = await getImageColors(absolutePath);
        
        return palette.slice(0, 3).map(color => color.hex());
    } catch (err) {
        console.warn(`\n⚠️ Erro ao extrair cores de [${imagePath}]:`, err.message);
        console.warn('Fallback ativado: Usando paleta padrão estilo Spotify Dark.\n');
        
        return ['#1DB954', '#191414', '#535353'];
    }
}

module.exports = { getColors };
