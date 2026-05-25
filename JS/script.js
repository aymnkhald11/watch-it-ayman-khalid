
.sec8 .card12{
    width: 310px;
    height: 420px;
    margin-left: 50px;
    margin-top: -240px;
    overflow: hidden;
    float: left;
    background-image: url(../images/Screenshot\ 2026-02-24\ 233819.png);
    background-size: cover;
    transition: transform 0.3s ease;
    display: inline-block;
    position: relative;
    perspective: 10000px;
}
.sec6 .cardd2{
    width: 310px;
    height: 420px;
    margin-left: 50px;
    margin-top: -240px;
    overflow: hidden;
    float: left;
    background-image: url(../images/);
    background-size: cover;
    transition: transform 0.3s ease;
    display: inline-block;
    position: relative;
    perspective: 10000px;
}
/* تصميم الـ Badge باستخدام After */
.cardd1::after {
    content: "⭐ 8.5 / 10"; /* النص الذي يظهر */
    position: absolute;
    top: -50px; /* مكان البداية خارج البطاقة من الأعلى */
    left: 50%;
    transform: translateX(-50%); /* لتوسيط العنصر أفقيًا */
    
    background-color: #ffc107; /* اللون الأصفر كما في الصورة */
    color: #000;
    padding: 6px 12px;
    font-size: 14px;
    font-weight: bold;
    border-radius: 0 0 10px 10px; /* حواف دائرية من الأسفل فقط */
    
    white-space: nowrap; /* لمنع النص من الانقسام */
    transition: top 0.4s ease-out; /* لتحديد سرعة ونوع حركة النزول */
    z-index: 10; /* لضمان ظهوره فوق الصورة */
}

/* تأثير الـ Hover - الحركة */
.cardd1:hover::after {
    top: 0; /* ينزل التقييم ليلامس حافة البطاقة العلوية */
}

/* تأثير إضافي (اختياري) لتكبير البطاقة قليلاً عند الهوفر */
.cardd1:hover {
    transform: scale(1.02);
    transition: 0.3s;
}



.card12::after {
    content: "⭐ 8.5 / 10"; /* النص الذي يظهر */
    position: absolute;
    top: -50px; /* مكان البداية خارج البطاقة من الأعلى */
    left: 50%;
    transform: translateX(-50%); /* لتوسيط العنصر أفقيًا */
    
    background-color: #ffc107; /* اللون الأصفر كما في الصورة */
    color: #000;
    padding: 6px 12px;
    font-size: 14px;
    font-weight: bold;
    border-radius: 0 0 10px 10px; /* حواف دائرية من الأسفل فقط */
    
    white-space: nowrap; /* لمنع النص من الانقسام */
    transition: top 0.4s ease-out; /* لتحديد سرعة ونوع حركة النزول */
    z-index: 10; /* لضمان ظهوره فوق الصورة */
}

/* تأثير الـ Hover - الحركة */
.card12:hover::after {
    top: 0; /* ينزل التقييم ليلامس حافة البطاقة العلوية */
}

/* تأثير إضافي (اختياري) لتكبير البطاقة قليلاً عند الهوفر */
.card12:hover {
    transform: scale(1.02);
    transition: 0.3s;
}




/* 1. الحاوية الأساسية للكارت الأول */

/* 2. تنسيق الوش والضهر (الأساس اللي شايل الصور) */

.front11, .back11 {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    backface-visibility: hidden; /* أهم خاصية: بتخفي الوش لما الضهر يظهر والعكس */
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); /* نعومة الحركة */
    border-radius: 12px; /* حواف دائرية خفيفة للشياكة */
    overflow: hidden;    /* عشان الصورة متطلعش برة الحواف الدائرية */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); /* ظل للكارت */
}

/* 3. التحكم في الصور جوه الكارت (عشان متكبرش وتبوظ الدنيا) */
.front11 img, .back11 img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* بتخلي الصورة تملى الكارت بالظبط ومن غير ما ت Compress أو تPixel */
}

/* 4. إعدادات الوش والضهر في الحالة العادية والـ Hover */
.front11 {
    transform: rotateY(0deg); /* الوش باصص لينا عادي */
    z-index: 2;
}

.back11 {
    transform: rotateY(180deg); /* الضهر لافف ومستخبي ورا */
    background-color: #1e222b;  /* خلفية غامقة احتياطي نفس لون موقعك */
}

/* 5. حركة اللف لما تقف بالماوس على الكارت */
.card1:hover .front11 {
    transform: rotateY(-180deg); /* الوش يلف لورا */
}

.card1:hover .back11 {
    transform: rotateY(0deg); /* الضهر يلف ويظهر قدامنا */
}

/* =================================================== */
/* 6. تنسيق شريط الأزرار الأسود اللي في الضهر */
/* =================================================== */
.front12, .back12 {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    backface-visibility: hidden; /* أهم خاصية: بتخفي الوش لما الضهر يظهر والعكس */
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); /* نعومة الحركة */
    border-radius: 12px; /* حواف دائرية خفيفة للشياكة */
    overflow: hidden;    /* عشان الصورة متطلعش برة الحواف الدائرية */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); /* ظل للكارت */
}

/* 3. التحكم في الصور جوه الكارت (عشان متكبرش وتبوظ الدنيا) */
.front12 img, .back12 img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* بتخلي الصورة تملى الكارت بالظبط ومن غير ما ت Compress أو تPixel */
}

/* 4. إعدادات الوش والضهر في الحالة العادية والـ Hover */
.front12 {
    transform: rotateY(0deg); /* الوش باصص لينا عادي */
    z-index: 2;
}

.back12{
    transform: rotateY(180deg); /* الضهر لافف ومستخبي ورا */
    background-color: #1e222b;  /* خلفية غامقة احتياطي نفس لون موقعك */
}

/* 5. حركة اللف لما تقف بالماوس على الكارت */
.card12:hover .front12 {
    transform: rotateY(-180deg); /* الوش يلف لورا */
}

.card12:hover .back12 {
    transform: rotateY(0deg); /* الضهر يلف ويظهر قدامنا */
}

.card-actions {
    position: absolute;
    bottom: 25px;
    left: 50%;
    transform: translateX(-50%); /* عشان يجي في النص بالظبط */
    display: flex;
    background-color: rgba(255, 255, 255, 0.95);
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    border-radius: 6px;
    overflow: hidden;
}

.action-btn {
    background: none;
    border: none;
    padding: 12px 18px;
    cursor: pointer;
    font-size: 16px;
    color: #222;
    transition: all 0.2s ease;
}

.action-btn:hover {
    background-color: #ff3368; /* لون بينك/أحمر لما تقف على الزرار زي المواقع العالمية */
    color: #fff;
}


