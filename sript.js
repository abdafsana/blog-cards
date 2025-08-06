const blogInfo = {
    1: {
        title: "2025-ci ildə xəyalınızdakı işi necə əldə etmək olar",
        image: "https://media.istockphoto.com/id/2196870531/photo/making-decision-on-the-move.jpg?s=612x612&w=0&k=20&c=l9LHXSh1d2NBSldDxSDRsLRDJwmm7mMuMsOTlQFcNW0=",
        content: "2025-ci ildə xəyalınızdakı işi əldə etmək strateji yanaşma tələb edir. Karyera məqsədlərinizi müəyyənləşdirin və onları bazar tələbləri ilə uyğunlaşdırın. CV-nizi müvafiq bacarıqları vurğulamaq üçün yeniləyin və LinkedIn kimi platformalardan istifadə edərək sənaye peşəkarları ilə şəbəkə qurun. Müsahibələrə hazırlaşmaq üçün şirkətləri araşdırın və ümumi sualları məşq edin. Fərqlənmək üçün uyğunlaşmaq və yeni texnologiyaları öyrənməyə açıq olun.",
        author: "John Doe",
        date: "1 Avqust 2025"
    },
    2: {
        title: "İşəgötürənlərin axtardığı ən yaxşı 10 bacarıq",
        image: "https://media.istockphoto.com/id/2173915109/photo/skill-competency-development-concept-up-new-ability-skill-training-for-technology-evolution.jpg?s=612x612&w=0&k=20&c=xjzDpZbVEdCXCOUqM6JzqVf8XmkK46vu05JwTc3QU8U=",
        content: "2025-ci ildə işəgötürənlər texniki və yumşaq bacarıqların qarışığını üstün tuturlar. Əsas bacarıqlar arasında məlumat analizi, bulud hesablamaları və AI bacarıqları, eləcə də ünsiyyət, komanda işi və uyğunlaşma var. Davamlı öyrənmə çox vacibdir – rəqabətədavamlı qalmaq üçün onlayn kursları nəzərdən keçirin. Bu bacarıqları CV-nizdə və müsahibələrdə nümayiş etdirin ki, potensial işəgötürənlərə dəyərinizi göstərəsiniz.",
        author: "Jane Smith",
        date: "28 İyul 2025"
    },
    3: {
        title: "Uzaqdan işin gələcəyi",
        image: "https://media.istockphoto.com/id/2187465701/photo/a-successful-businesswoman-is-using-a-laptop-and-working-in-the-office.jpg?s=612x612&w=0&k=20&c=qWWdbFydb4gUN4FUHDynPHiXfKXMy08MDqHf5m20gr0=",
        content: "Uzaqdan iş qalıcıdır və hibrid modellər norma çevrilir. Şirkətlər əməkdaşlığı artırmaq üçün Zoom və Slack kimi alətlərə sərmayə qoyurlar. Lakin iş-həyat balansı və rəqəmsal yorğunluq kimi problemlər davam edir. Uğur qazanmaq üçün xüsusi iş yeri yaradın, aydın ünsiyyət qurun və uzaqdan iş trendləri haqqında yenilənin.",
        author: "Alice Johnson",
        date: "25 İyul 2025"
    },
    4: {
        title: "Karyera uğuru üçün şəbəkə qurma məsləhətləri",
        image: "https://media.istockphoto.com/id/2161111602/photo/happy-multiracial-business-team-talking-on-a-meeting-in-the-office.jpg?s=612x612&w=0&k=20&c=UVzKdUInmPiMU4RVMq9Ws_ouXevRLX56nuq_AmVMT-U=",
        content: "Şəbəkə qurma karyera inkişafı üçün güclü bir vasitədir. Sənaye tədbirlərində iştirak edin, onlayn icmalara qoşulun və X kimi platformalarda fəal olun. Dəyər təklif edərək, məsələn, fikirləri paylaşaraq və ya başqalarına kömək edərək səmimi əlaqələr qurun. Əlaqələri müntəzəm olaraq izləyin və imkanlarınızı genişləndirmək üçün peşəkar onlayn mövcudluq yaradın.",
        author: "Bob Wilson",
        date: "20 İyul 2025"
    },
    5: {
        title: "Qalib CV necə yazılır",
        image: "https://media.istockphoto.com/id/1303506802/photo/businessman-reading-a-resume-on-digital-tablet-to-hire-correct-personnel.jpg?s=612x612&w=0&k=20&c=kiyMjTPyJY34QH_o_y2NKv37FIXRmstHPGW4196loqg=",
        content: "Qalib CV qısa, uyğunlaşdırılmış və təsirli olmalıdır. Nailiyyətləri təsvir etmək üçün fəaliyyət fellərindən istifadə edin, mümkün olduqda nəticələri rəqəmlərlə göstərin və hər iş müraciəti üçün CV-ni fərdiləşdirin. Peşəkar xülasə, müvafiq bacarıqlar və son təcrübələri daxil edin. Diqqətlə yoxlayın və güclü ilk təəssürat yaratmaq üçün təmiz, müasir dizayn seçin.",
        author: "Emma Davis",
        date: "15 İyul 2025"
    }
};

document.querySelectorAll('.read-more').forEach(button => {
    button.addEventListener('click', () => {
        const blogId = button.getAttribute('data-blog-id');
        const modal = document.getElementById('blog-modal');
        const modalBody = document.getElementById('modal-body');
        const blog = blogInfo[blogId];

        modalBody.innerHTML = `
                    <img src="${blog.image}" alt="${blog.title}">
                    <h2>${blog.title}</h2>
                    <p class="blog-meta">Müəllif: ${blog.author} | ${blog.date}</p>
                    <p>${blog.content}</p>
                `;

        modal.style.display = 'flex';
    });
});

document.querySelector('.cancel').addEventListener('click', () => {
    document.getElementById('blog-modal').style.display = 'none';
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('blog-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});