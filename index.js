const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Redraw content after resize
    ctx.fillStyle = '#2196F3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.fillText('Resized: ' + canvas.width + 'x' + canvas.height, 20, 40);
}

// Initial setup
resizeCanvas();

// Listen for window resize events
window.addEventListener('resize', resizeCanvas);