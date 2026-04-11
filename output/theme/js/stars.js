const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height, stars = [], sparks = [];

function init() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    stars = [];
    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.5,
            opacity: Math.random(),
            speed: Math.random() * 0.05
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw stars
    ctx.fillStyle = '#ffffff';
    stars.forEach(star => {
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Subtle movement
        star.y -= star.speed;
        if (star.y < 0) star.y = height;
        
        // Twinkle
        star.opacity += (Math.random() - 0.5) * 0.05;
        if (star.opacity < 0) star.opacity = 0;
        if (star.opacity > 1) star.opacity = 1;
    });

    // Subtle sparks
    if (Math.random() < 0.02) {
        sparks.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2,
            opacity: 1,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            life: 1.0
        });
    }

    ctx.fillStyle = '#fff';
    sparks.forEach((spark, i) => {
        ctx.globalAlpha = spark.opacity;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx.fill();
        
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.life -= 0.01;
        spark.opacity = spark.life;
        
        if (spark.life <= 0) {
            sparks.splice(i, 1);
        }
    });
    
    ctx.globalAlpha = 1.0;
    requestAnimationFrame(draw);
}

window.addEventListener('resize', init);
init();
draw();
