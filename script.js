// Main color palette functionality

// 1. Generate random color
function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 2. Generate random palette
function generateRandomPalette() {
    const palette = [];
    for (let i = 0; i < 5; i++) {
        palette.push(generateRandomColor());
    }
    displayPalette(palette);
}

// 3. Display palette
function displayPalette(colors) {
    const paletteDiv = document.getElementById('currentPalette');
    paletteDiv.innerHTML = '';
    
    colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.innerHTML = `<span>${color}</span>`;
        colorBox.onclick = () => copyToClipboard(color);
        paletteDiv.appendChild(colorBox);
    });
}

// 4. Copy color to clipboard
function copyToClipboard(color) {
    navigator.clipboard.writeText(color)
        .then(() => alert('Color copied to clipboard!'))
        .catch(err => console.error('Failed to copy:', err));
}

// 5. Generate harmonious colors
function generateHarmonious() {
    const baseHue = Math.random() * 360;
    const palette = [];
    
    for (let i = 0; i < 5; i++) {
        const hue = (baseHue + i * 72) % 360;
        palette.push(`hsl(${hue}, 70%, 60%)`);
    }
    displayPalette(palette);
}

// 6. Generate from base color
function generateFromBase() {
    const baseColor = document.getElementById('baseColor').value;
    const palette = [baseColor];
    
    // Add variations of the base color
    for (let i = 1; i < 5; i++) {
        const variation = adjustBrightness(baseColor, i * 20 - 40);
        palette[i] = variation;
    }
    displayPalette(palette);
}

// 7. Adjust color brightness
function adjustBrightness(hex, percent) {
    const num = parseInt(hex.slice(1), 16);
    const r = (num >> 16) + percent;
    const g = ((num >> 8) & 0x00FF) + percent;
    const b = (num & 0x0000FF) + percent;
    
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// 8. Save palette
function savePalette() {
    const currentPalette = Array.from(document.querySelectorAll('.color-box'))
        .map(box => box.style.backgroundColor);
    
    const savedPalettes = document.getElementById('savedPalettes');
    const paletteElement = document.createElement('div');
    paletteElement.className = 'saved-palette';
    
    // Convert colors to hex format for consistent copying
    const hexColors = currentPalette.map(color => {
        // Handle both hex and hsl formats
        if (color.startsWith('#')) return color;
        // Create a temporary element to convert hsl to hex
        const temp = document.createElement('div');
        temp.style.backgroundColor = color;
        document.body.appendChild(temp);
        const computed = window.getComputedStyle(temp).backgroundColor;
        document.body.removeChild(temp);
        // Convert rgb to hex
        const rgb = computed.match(/\d+/g).map(Number);
        return rgbToHex(rgb[0], rgb[1], rgb[2]);
    });

    // Create color boxes
    hexColors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'saved-color';
        colorBox.style.backgroundColor = color;
        colorBox.setAttribute('data-color', color);
        paletteElement.appendChild(colorBox);
    });

    // Add click handler to copy entire palette
    paletteElement.onclick = () => {
        const colors = hexColors.join(', ');
        navigator.clipboard.writeText(colors)
            .then(() => {
                paletteElement.classList.add('copied');
                setTimeout(() => paletteElement.classList.remove('copied'), 1000);
                alert('Palette copied to clipboard!');
            })
            .catch(err => console.error('Failed to copy:', err));
    };
    
    savedPalettes.appendChild(paletteElement);
}

// 9. Convert RGB to Hex
function rgbToHex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// 10. Initialize app
function initApp() {
    generateRandomPalette();
    document.getElementById('baseColor').value = generateRandomColor();
}

// Start the app
initApp();