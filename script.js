// Kata-kata romantis
const quotes = [
    "Setiap kali aku melihatmu, hatiku selalu berdebar.",
    "Kamu adalah alasan aku tersenyum tanpa sebab.",
    "Aku tidak tahu apa itu cinta, tapi aku tahu aku menyukaimu.",
    "Jika aku bisa memberimu satu hal dalam hidup ini, aku ingin memberi kamu kemampuan untuk melihat dirimu melalui mataku.",
    "Kamu membuat hidupku lebih indah hanya dengan hadir di dalamnya.",
    "Hatiku selalu berkata satu hal: aku menyukaimu.",
    "Kalau aku bisa memetik bintang untukmu, aku pasti melakukannya.",
    "Setiap detik bersamamu terasa seperti mimpi yang indah.",
    "Kamu adalah inspirasiku untuk menjadi versi terbaik dari diriku.",
    "Maukah kamu menjadi Pacarku?"
];

let currentQuoteIndex = 0;

// Elemen halaman
const mainPage = document.getElementById('main-page');
const romanticPage = document.getElementById('romantic-page');
const quoteText = document.getElementById('romantic-quote');
const startBtn = document.getElementById('start-btn');
const nextQuoteBtn = document.getElementById('next-quote-btn');

// Hati dan confetti
const heartsContainer = document.getElementById('hearts');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Fungsi halaman romantis
function showRomanticPage() {
    mainPage.style.display = 'none';
    romanticPage.style.display = 'flex';
    displayQuote();
}

// Menampilkan kata romantis berbeda tiap klik
function displayQuote() {
    quoteText.textContent = quotes[currentQuoteIndex];

    // Ganti warna background berbeda tiap kata
        const colors = [
        ['#ff9a9e','#fecfef'],
        ['#fad0c4','#ffd1ff'],
        ['#fbc2eb','#a6c1ee'],
        ['#ffecd2','#fcb69f'],
        ['#ff9a9e','#ffdde1'],
        ['#a1c4fd','#c2e9fb'],
        ['#d4fc79','#96e6a1'],
        ['#84fab0','#8fd3f4'],
        ['#fddb92','#d1fdff'],  
        ['#ffe0f0','#ffb3c6']  
    ];
    const color = colors[currentQuoteIndex % colors.length];
    romanticPage.style.background = `linear-gradient(to right, ${color[0]}, ${color[1]})`;

    createHearts();
    launchConfetti();

    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
}

// Tombol start
startBtn.addEventListener('click', showRomanticPage);
nextQuoteBtn.addEventListener('click', displayQuote);

// Hati jatuh
function createHearts() {
    for(let i=0; i<10; i++){
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = '❤️';
        heart.style.left = Math.random()*100+'vw';
        heart.style.fontSize = Math.random()*24+20+'px';
        heart.style.animationDuration = 3+Math.random()*2+'s';
        heartsContainer.appendChild(heart);
        setTimeout(()=>heart.remove(), 5000);
    }
}

// Confetti sederhana
function launchConfetti() {
    const confettis = [];
    for(let i=0; i<100; i++){
        confettis.push({
            x: Math.random()*canvas.width,
            y: Math.random()*canvas.height - canvas.height,
            r: Math.random()*6 + 4,
            d: Math.random()*10 + 5,
            color: `hsl(${Math.random()*360}, 100%, 50%)`
        });
    }

    let animation = setInterval(() => {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        for(let i=0;i<confettis.length;i++){
            let c = confettis[i];
            c.y += c.d;
            c.x += Math.sin(c.y*0.05);
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(c.x,c.y,c.r,0,Math.PI*2,false);
            ctx.fill();

            if(c.y > canvas.height){
                c.y = -10;
                c.x = Math.random()*canvas.width;
            }
        }
    },16);

    setTimeout(()=>clearInterval(animation),3000);
}

// Responsif canvas
window.addEventListener('resize',()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});