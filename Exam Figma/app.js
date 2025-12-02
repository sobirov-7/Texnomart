let Phones = [
    { brand: "Samsung", model: "Galaxy S25 Ultra", color: "Black", price: 1200, img: "./assets/IMAGE 2025-11-25 08:01:40.jpg" },
    { brand: "Apple", model: "iPhone 14 Pro Max", color: "Gold", price: 700, img: "assets/IMAGE 2025-11-25 08:02:33.jpg" },
    { brand: "Xiaomi", model: "Redmi Note 13 Pro", color: "Black", price: 320, img: "assets/IMAGE 2025-11-25 08:01:55.jpg" },
    { brand: "Realme", model: "Realme 12 Pro", color: "Blue", price: 350, img: "assets/IMAGE 2025-11-25 08:02:48.jpg" },

    { brand: "Honor", model: "Honor X9B", color: "Orange", price: 330, img: "assets/IMAGE 2025-11-25 08:01:13.jpg" },

    { brand: "Samsung", model: "Galaxy A55", color: "Blue", price: 380, img: "assets/IMAGE 2025-11-25 08:03:19.jpg" },
    { brand: "Apple", model: "iPhone 15", color: "Pink", price: 900, img: "assets/IMAGE 2025-11-25 08:01:05.jpg" },
    { brand: "Apple", model: "iPhone 14 Pro", color: "Gold", price: 800, img: "assets/IMAGE 2025-11-25 08:02:33.jpg" },
    { brand: "Xiaomi", model: "Poco X6 Pro", color: "Yellow", price: 290, img: "assets/IMAGE 2025-11-25 08:00:26.jpg" },
    { brand: "Xiaomi", model: "Redmi 12", color: "Silver", price: 180, img: "assets/IMAGE 2025-11-25 08:01:34.jpg" },
    { brand: "Samsung", model: "Galaxy A35", color: "Light Blue", price: 350, img: "assets/IMAGE 2025-11-25 08:03:04.jpg" },
    { brand: "Apple", model: "iPhone 12", color: "White", price: 500, img: "assets/IMAGE 2025-11-25 08:02:08.jpg" },
    { brand: "Google", model: "Pixel 8", color: "Black", price: 750, img: "assets/IMAGE 2025-11-25 08:02:01.jpg" },
    { brand: "Vivo", model: "Vivo V30", color: "Green", price: 400, img: "assets/IMAGE 2025-11-25 08:00:57.jpg" },

    { brand: "Samsung", model: "Galaxy M54", color: "Dark Blue", price: 300, img: "assets/telegram-cloud-photo-size-2-5271752789258341547-y.jpg" },
    { brand: "Oppo", model: "Oppo Reno 11", color: "White", price: 450, img: "assets/IMAGE 2025-11-25 08:03:12.jpg" },
    { brand: "Apple", model: "iPhone 13", color: "Midnight", price: 600, img: "assets/IMAGE 2025-11-25 08:00:49.jpg" },
    { brand: "Realme", model: "Realme C67", color: "Green", price: 220, img: "assets/IMAGE 2025-11-25 08:02:16.jpg" },
    { brand: "Honor", model: "Honor 90", color: "Black", price: 500, img: "assets/IMAGE 2025-11-25 08:02:57.jpg" },

    { brand: "Xiaomi", model: "Redmi 12", color: "Silver", price: 180, img: "assets/IMAGE 2025-11-25 08:01:34.jpg" },
    { brand: "Samsung", model: "Galaxy A35", color: "Light Blue", price: 350, img: "assets/IMAGE 2025-11-25 08:03:04.jpg" },
    { brand: "Apple", model: "iPhone 12", color: "White", price: 500, img: "assets/IMAGE 2025-11-25 08:02:08.jpg" },
    { brand: "Google", model: "Pixel 8", color: "Black", price: 750, img: "assets/IMAGE 2025-11-25 08:02:01.jpg" },
    { brand: "Infinix", model: "Infinix Hot 40", color: "Green", price: 160, img: "assets/IMAGE 2025-11-25 08:00:45.jpg" },
    { brand: "Apple", model: "iPhone 13", color: "Midnight", price: 600, img: "assets/IMAGE 2025-11-25 08:00:49.jpg" },
    { brand: "Realme", model: "Realme C67", color: "Green", price: 220, img: "assets/IMAGE 2025-11-25 08:02:16.jpg" },
    { brand: "Honor", model: "Honor 90", color: "Black", price: 500, img: "assets/IMAGE 2025-11-25 08:02:57.jpg" },

    { brand: "Xiaomi", model: "Mi 11 Lite", color: "Blue", price: 270, img: "assets/telegram-cloud-photo-size-2-5271752789258341547-y.jpg" },
    { brand: "Samsung", model: "Galaxy Z Flip 5", color: "Purple", price: 1000, img: "assets/IMAGE 2025-11-25 08:02:48.jpg" },
    { brand: "Apple", model: "iPhone SE 2022", color: "Red", price: 430, img: "assets/telegram-cloud-photo-size-2-5271752789258341549-x.jpg" },
    { brand: "Realme", model: "Realme 11", color: "Gold", price: 280, img: "assets/IMAGE 2025-11-25 08:02:48.jpg" },
    { brand: "Xiaomi", model: "Redmi Note 13 Pro", color: "Black", price: 320, img: "assets/IMAGE 2025-11-25 08:01:55.jpg" },
    { brand: "Realme", model: "Realme 12 Pro", color: "Blue", price: 350, img: "assets/IMAGE 2025-11-25 08:02:48.jpg" },
    { brand: "Honor", model: "Honor X9B", color: "Orange", price: 330, img: "assets/IMAGE 2025-11-25 08:01:13.jpg" },

    { brand: "Samsung", model: "Galaxy A55", color: "Blue", price: 380, img: "assets/IMAGE 2025-11-25 08:03:19.jpg" },
    { brand: "Apple", model: "iPhone 15", color: "Pink", price: 900, img: "assets/IMAGE 2025-11-25 08:01:05.jpg" },
    { brand: "Apple", model: "iPhone 14 Pro", color: "Gold", price: 800, img: "assets/IMAGE 2025-11-25 08:02:33.jpg" },
    { brand: "Xiaomi", model: "Poco X6 Pro", color: "Yellow", price: 290, img: "assets/IMAGE 2025-11-25 08:00:26.jpg" },
    { brand: "Samsung", model: "Galaxy M54", color: "Dark Blue", price: 300, img: "assets/telegram-cloud-photo-size-2-5271752789258341547-y.jpg" },
    { brand: "Oppo", model: "Oppo Reno 11", color: "White", price: 450, img: "assets/IMAGE 2025-11-25 08:03:12.jpg" },
    { brand: "Samsung", model: "Galaxy M54", color: "Dark Blue", price: 300, img: "assets/telegram-cloud-photo-size-2-5271752789258341547-y.jpg" },
    { brand: "Oppo", model: "Oppo Reno 11", color: "White", price: 450, img: "assets/IMAGE 2025-11-25 08:03:12.jpg" },
    { brand: "Samsung", model: "Galaxy A55", color: "Blue", price: 380, img: "assets/IMAGE 2025-11-25 08:03:19.jpg" },
    { brand: "Apple", model: "iPhone 15", color: "Pink", price: 900, img: "assets/IMAGE 2025-11-25 08:01:05.jpg" },
    { brand: "Samsung", model: "Jet 75 Vacuum", color: "Grey", price: 350, img: "assets/IMAGE 2025-12-02 08:07:37.jpg" },
    { brand: "Bosch", model: "Food Processor", color: "White", price: 160, img: "assets/IMAGE 2025-12-02 08:06:31.jpg" },
    {
        brand: "Philips", model: "Blender ProMix", color: "Black", price: 110, img: "assets/IMAGE 2025-12-02 08:07:29.jpg" },
    { brand: "Midea", model: "Air Cooler 20L", color: "White", price: 130, img: "assets/IMAGE 2025-12-02 08:07:48.jpg" },
    { brand: "Toshiba", model: "40\" FullHD TV", color: "Black", price: 270, img: "assets/IMAGE 2025-12-02 08:07:05.jpg" },
    {
        brand: "Rikon", model: "Electric Kettle 2L", color: "Blue", price: 35, img: "assets/IMAGE 2025-12-02 08:06:57.jpg" },
    { brand: "Gorenje", model: "Oven 65L", color: "Black", price: 420, img: "assets/IMAGE 2025-12-02 08:07:12.jpg" },

    { brand: "Haier", model: "Front Load 7kg", color: "White", price: 320, img: "assets/IMAGE 2025-12-02 08:06:41.jpg" },
    { brand: "Braun", model: "Hand Blender MQ7", color: "Black", price: 120, img: "assets/IMAGE 2025-12-02 08:06:37.jpg" },
    { brand: "Samsung", model: "Microwave 23L", color: "Black", price: 150, img: "assets/IMAGE 2025-12-02 08:06:49.jpg" },
    { brand: "Tefal", model: "Toaster Express", color: "Red", price: 60, img: "assets/IMAGE 2025-12-02 08:07:29.jpg" },
    { brand: "LG", model: "Air Purifier PuriCare", color: "White", price: 350, img: "assets/IMAGE 2025-12-02 08:07:42.jpg" },

    { brand: "Panasonic", model: "Rice Cooker 2L", color: "Silver", price: 90, img: "assets/IMAGE 2025-12-02 08:06:19.jpg" }
];


let body = document.querySelector(".Cards");

let search = document.getElementById("search")

function RenderCard(Phones) {
    body.innerHTML = ""

    Phones.map((item) => {

        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
        <img src="${item.img}" alt="${item.brand}">
        <h2>${item.brand}</h2>
        <p>${item.model}</p>
        <i>${item.color}</i> <br>
        <div>
        <mark>${item.price} $</mark>
        <button> 🛒 </button>
        </div>
    `;

        body.appendChild(card);
    });
}
RenderCard(Phones)

search.oninput = () => {
    let searchvalue = search.value.toLowerCase()
    console.log(searchvalue);
    let filteredcards = Phones.filter((item) => item.brand.toLowerCase().includes(searchvalue))
    console.log(filteredcards);
    RenderCard(filteredcards)
}





const form = document.querySelector('.formMessage')
const messageInp = document.getElementById('message')
const phoneInp = document.getElementById('phone')


const TELEGRAM_BOT_TOKEN = "8587953455:AAGzYJBUp0ZgyrJfXBxxsDq0TL5C3JG9S_w"
const CHAT_ID = "2090651301"


form.addEventListener('submit', async (e) => {
    e.preventDefault()


    const message = messageInp.value.trim()
    const phone = phoneInp.value.trim()


    const fullMessage = `📩 Yangi so'rov: \n\n 📃 Xabar: ${message}\n 📞 Telefon: ${phone}`


    const URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`


    const payload = {
        chat_id: CHAT_ID,
        text: fullMessage
    }

    try {
        const response = await fetch(URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        if (response.ok) {
            alert('Xabar muvaffaqiyatli yuborildi!')
            form.reset()
        } else {
            alert('Xatolik yuz berdi.')
        }

    } catch (error) {
        console.log(error.message);
    }
})


const openFormBtn = document.getElementById('Kirish')
const closeFormBtn = document.querySelector('.close-btn')
const overlay = document.getElementById('overlay')

openFormBtn.addEventListener('click', () => {
    overlay.style.display = 'flex'
})

closeFormBtn.addEventListener('click', () => {
    overlay.style.display = 'none'
})

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        overlay.style.display = 'none'
    }
})


closeFormBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();       
    overlay.style.display = 'none';
});
