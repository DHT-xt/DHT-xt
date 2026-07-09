const fs = require('fs');
const path = require('path');
const { getColors } = require('./colors');
const generateSVG = require('./template');

async function main() {
    try {
        const songsPath = path.join(__dirname, '../songs.json');
        const songs = JSON.parse(fs.readFileSync(songsPath, 'utf-8'));
        
        const song = songs[0]; 
        
        const coverPath = path.join(__dirname, '../', song.cover);
        
        if (!fs.existsSync(coverPath)) {
            console.error(`❌ Erro: Arquivo de capa não encontrado em: ${coverPath}`);
            return;
        }

        const ext = path.extname(coverPath).toLowerCase();
        const mimeType = ext === '.png' ? 'image/png' : 'image/jpeg';
        const coverBuffer = fs.readFileSync(coverPath);
        const coverBase64 = `data:${mimeType};base64,${coverBuffer.toString('base64')}`;

        console.log(`🎨 Analisando espectro de cores da imagem de "${song.title}"...`);
        const colors = await getColors(coverPath);

        const svgContent = generateSVG({
            title: song.title,
            artist: song.artist,
            coverBase64: coverBase64,
            primaryColor: colors[0],
            secondaryColor: colors[1],
            tertiaryColor: colors[2]
        });

        const outputPath = path.join(__dirname, '../assets/music-box.svg');
        const outputDir = path.dirname(outputPath);

        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        fs.writeFileSync(outputPath, svgContent, 'utf-8');
        console.log(`✅ Sucesso! Jukebox gerado em: assets/music-box.svg`);

    } catch (error) {
        console.error('❌ Ocorreu um erro crítico ao gerar o Jukebox:', error);
    }
}

main();
