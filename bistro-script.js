// 1. منيو الموبايل
document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('nav-open');
});

// 2. الموسيقى
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        music.play();
        musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
    }
    isPlaying = !isPlaying;
});

// 3. عداد Happy Hour
function happyHourCountdown() {
    const now = new Date();
    const happyStart = new Date();
    happyStart.setHours(17, 0, 0, 0);
    const happyEnd = new Date();
    happyEnd.setHours(19, 0, 0, 0);
    
    let target = now < happyStart? happyStart : happyEnd;
    if (now > happyEnd) {
        target.setDate(target.getDate() + 1);
        target.setHours(17, 0, 0, 0);
    }
    
    const diff = target - now;
    const h = Math.floor(diff / 1000 / 60 / 60);
    const m = Math.floor(diff / 1000 / 60) % 60;
    const s = Math.floor(diff / 1000) % 60;
    
    document.getElementById('happy-countdown').textContent = 
        now >= happyStart && now <= happyEnd? 'بدأ الآن!' : `${h}:${m}:${s}`;
}
setInterval(happyHourCountdown, 1000);

// 4. طبق اليوم - بيتغير تلقائي حسب اليوم
const dailySpecials = [
    { name: 'سلمون مشوي بالأعشاب', price: 450, img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600', desc: 'سلمون نرويجي مع صوص الليمون والزبدة' },
    { name: 'ستيك واجيو', price: 850, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600', desc: 'لحم واجيو ياباني درجة A5' },
    { name: 'ريزوتو الفطر البري', price: 320, img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600', desc: 'ريزوتو كريمي مع فطر بورسيني' },
    { name: 'بط كونفيه', price: 480, img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600', desc: 'بط فرنسي مع صوص البرتقال' },
    { name: 'لوبستر ثيرميدور', price: 1200, img: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600', desc: 'لوبستر طازج بالكريمة والجبن' },
    { name: 'تورتيليني الكمأة', price: 380, img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600', desc: 'باستا محشية مع زيت الكمأة الأسود' },
    { name: 'ضلع خروف مشوي', price: 550, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600', desc: 'متبل 24 ساعة ومشوي على الفحم' }
];

const today = new Date().getDay();
const special = dailySpecials[today];
document.getElementById('daily-special').innerHTML = `
    <img src="${special.img}" alt="${special.name}">
    <h3>${special.name}</h3>
    <p>${special.desc}</p>
    <div class="price">${special.price} جنيه</div>
`;

// 5. المنيو
const menuItems = [
    { name: 'شوربة البصل الفرنسية', price: 120, category: 'appetizer', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', tags: [] },
    { name: 'سلطة كينوا', price: 180, category: 'appetizer', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400', tags: ['vegan'] },
    { name: 'فيليه منيون', price: 650, category: 'main', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', tags: [] },
    { name: 'سلمون ترياكي', price: 480, category: 'main', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', tags: [] },
    { name: 'باستا الكمأة', price: 420, category: 'main', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', tags: [] },
    { name: 'تشيز كيك التوت', price: 150, category: 'dessert', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400', tags: [] },
    { name: 'سوفليه الشوكولاتة', price: 180, category: 'dessert', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', tags: [] },
    { name: 'برجر نباتي', price: 220, category: 'main', img: 'https://images.unsplash.com/photo-1525059696034-4967a729002e?w=400', tags: ['vegan'] }
];

function renderMenu(filter = 'all') {
    const grid = document.getElementById('menu-grid');
    const filtered = filter === 'all'? menuItems : menuItems.filter(item => 
        item.category === filter || item.tags.includes(filter)
    );
    
    grid.innerHTML = filtered.map(item => `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price} ج</span>
                </div>
                <div class="tags">
                    ${item.tags.includes('vegan')? '<span class="tag"><i class="fas fa-leaf"></i> نباتي</span>' : ''}
                </div>
            </div>
        </div>
    `).join('');
}

renderMenu();

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.dataset.filter);
    });
});

// 6. حجز الطاولة
let selectedTable = null;
document.querySelectorAll('.table:not(.booked)').forEach(table => {
    table.addEventListener('click', () => {
        document.querySelectorAll('.table').forEach(t => t.classList.remove('selected'));
        table.classList.add('selected');
        selectedTable = table.dataset.table;
        document.getElementById('res-table').value = selectedTable;
        document.getElementById('selected-table-text').textContent = `تم اختيار طاولة رقم ${selectedTable}`;
    });
});

document.getElementById('reserveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedTable) {
        alert('من فضلك اختاري طاولة أولاً');
        return;
    }
    
    const name = document.getElementById('res-name').value;
    const phone = document.getElementById('res-phone').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    
    const msg = `مرحبا، أريد حجز طاولة%0Aالاسم: ${name}%0Aالموبايل: ${phone}%0Aالتاريخ: ${date}%0Aالساعة: ${time}%0Aطاولة رقم: ${selectedTable}`;
    window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
});

// 7. QR Modal
const qrModal = document.getElementById('qr-modal');
document.getElementById('qr-btn').addEventListener('click', () => qrModal.style.display = 'block');
document.querySelector('.close-modal').addEventListener('click', () => qrModal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === qrModal) qrModal.style.display = 'none';
});