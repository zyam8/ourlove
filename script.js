document.getElementById('start-heart').addEventListener('click', function() {
    this.style.display = 'none'; 
    const container = document.getElementById('tree-container');
    container.classList.remove('hidden'); 
    
    createTree();
    startTimer();
});

function createTree() {
    const tree = document.querySelector('.tree');
    
    // කලින් තියෙන hearts අයින් කරනවා (අවශ්‍ය නම් විතරක්)
    tree.innerHTML = '<div class="trunk"></div>';

    // Hearts ගාන 150ක් කළා ලස්සනට shape එක එන්න
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            let heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            
            // ලොකු Heart එකක් හැදෙන ගණිතමය සමීකරණය (Heart Curve)
            const t = Math.random() * Math.PI * 2;
            
            // පොඩි විසිරීමක් (scatter) දෙනවා නිකන්ම ඉරක් වගේ නොවී පිරුණු ගතියක් එන්න
            const scatterX = (Math.random() - 0.5) * 15;
            const scatterY = (Math.random() - 0.5) * 15;

            // Heart Math
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            // Scale එක (ගහේ සයිස් එක) සහ Position එක
            const scale = 5.5; 
            const finalX = (x * scale) + 150 + scatterX; // 150 කියන්නේ මැද
            const finalY = (y * scale) + 100 + scatterY; // 100 කියන්නේ උස

            heart.style.left = finalX + 'px';
            heart.style.top = finalY + 'px';
            tree.appendChild(heart);
        }, i * 40); // තත්පර ගාණ ටිකක් අඩු කළා ඉක්මනට හැදෙන්න
    }
}

function startTimer() {
    const startDate = new Date("2025-08-19T00:00:00").getTime(); // ඔයාගේ දිනය මෙතන දෙන්න
    
    setInterval(() => {
        const now = new Date().getTime();
        const diff = now - startDate;
        
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('counter').innerHTML = 
            `${d} Days ${h} Hours ${m} Minutes ${s} Seconds`;
    }, 1000);
}