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

 
// ==============================
// 初心者診断
// ==============================


const diagnosisButtons = document.querySelectorAll(".diagnosis-btn");

const diagnosisResult = document.getElementById(
    "diagnosis-result"
);



diagnosisButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        let result = "";


        if(button.dataset.result === "basic"){


            result = `

            🌱 初心者安心タイプ<br><br>

            まずは<br>

            「リーチ」「タンヤオ」「役牌」<br>

            から覚えるのがおすすめ！

            `;


        }


        else if(button.dataset.result === "attack"){


            result = `

            🔥 得点チャレンジタイプ<br><br>

            「混一色」や「七対子」など<br>

            高得点を狙える役を覚えてみよう！

            `;


        }


        else if(button.dataset.result === "think"){


            result = `

            🧩 戦略タイプ<br><br>

            「ピンフ」や「一気通貫」など<br>

            形を考える役がおすすめ！

            `;


        }



        diagnosisResult.innerHTML = result;


        diagnosisResult.classList.add(
            "result-card"
        );


    });


});





// ==============================
// 新しく追加したカードの表示演出
// ==============================



const newCards = document.querySelectorAll(
    "#goal .card, .word-card"
);



const newObserver = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add(
                "show"
            );


        }


    });



},{

    threshold:0.2


});



newCards.forEach(card=>{


    newObserver.observe(card);


});
