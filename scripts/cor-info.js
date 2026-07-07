const path = require('path');
const fs = require('fs');
const getColors = require('get-image-colors');

const imagePath = path.join(__dirname, '..', 'covers', 'readymade.jpg');

if (fs.existsSync(imagePath)) {
  
  getColors(imagePath).then(colors => {
    console.log('--- Cores Extraídas ---');
    
    colors.forEach((color, index) => {
      console.log(`Cor ${index + 1}: ${color.hex()}`);
    });
    
  }).catch(err => {
    console.error('Erro ao processar as cores da imagem:', err);
  });

} else {
  console.error(`Erro: O arquivo não foi encontrado no caminho: ${imagePath}`);
}
