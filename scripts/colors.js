const getImageColors = require('get-image-colors');
const path = require('path');

async function getColors(imagePath) {
    try {
        const absolutePath = path.resolve(imagePath);
        
        // O get-image-colors lê o arquivo de forma direta e estável
        const palette = await getImageColors(absolutePath);
        
        // Mapeia as 3 primeiras cores encontradas diretamente para formato #HEX
        return palette.slice(0, 3).map(color => color.hex());
    } catch (err) {
        console.warn(`\n⚠️ Erro ao extrair cores de [${imagePath}]:`, err.message);
        console.warn('Fallback ativado: Usando paleta padrão estilo Spotify Dark.\n');
        
        // Cores de segurança caso o arquivo de imagem falhe por algum motivo
        return ['#1DB954', '#191414', '#535353'];
    }
}

module.exports = { getColors };
