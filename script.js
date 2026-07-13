// ==============================
// スクロールでふわっと表示
// ==============================

const fadeItems = document.querySelectorAll(
    ".card, .flow-card, .quiz-box, .qa-box details, .about-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("fade","show");

        }

    });

},{

    threshold:0.2

});

fadeItems.forEach(item=>{

    observer.observe(item);

});


// ==============================
// クイズ
// ==============================

const buttons=document.querySelectorAll(".quiz-btn");

const result=document.getElementById("quiz-result");

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        if(button.dataset.answer==="true"){

            result.textContent="🎉 正解！麻雀は基本4人で遊びます！";

            result.style.color="#4CAF50";

        }else{

            result.textContent="😢 残念！もう一度考えてみよう！";

            result.style.color="#ff7b54";

        }

    });

});


// ==============================
// ボタンを押した時
// ==============================

const start=document.querySelector(".button");

if(start){

start.addEventListener("click",()=>{

    start.style.transform="scale(.95)";

    setTimeout(()=>{

        start.style.transform="scale(1)";

    },150);

});

}


// ==============================
// ナビゲーション
// ==============================

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const id=this.getAttribute("href");

        document.querySelector(id).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ==============================
// 役図鑑カード演出
// ==============================


const yakuCards = document.querySelectorAll(".yaku-card");


const yakuObserver = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show-yaku");


        }


    });


},{

    threshold:0.2

});



yakuCards.forEach(card=>{


    yakuObserver.observe(card);


});




// ==============================
// 役図鑑クリック演出
// ==============================


yakuCards.forEach(card=>{


    card.addEventListener("click",()=>{


        card.classList.toggle("selected");


    });


});