var $grid = $('.xgrid').isotope({});
 // filter items on button click

 $('.filter-button-group').on('click', 'button', function () {
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({filter: filterValue });

});


// =================================//

let btn = document.querySelectorAll('.ok');
let details1 = document.getElementById('detailss1');
let details2 = document.getElementById('detailss2');
let details3 = document.getElementById('detailss3');
let details4 = document.getElementById('detailss4');
let details5 = document.getElementById('detailss5');
let details6 = document.getElementById('detailss6');
let details7 = document.getElementById('detailss7');
let details8 = document.getElementById('detailss8');

let content = document.getElementById('content')

let card1 = document.getElementById('cards1')
let card2 = document.getElementById('cards2')
let card3 = document.getElementById('cards3')
let card4 = document.getElementById('cards4')
let card5 = document.getElementById('cards5')
let card6 = document.getElementById('cards6')
let card7 = document.getElementById('cards7')
let card8 = document.getElementById('cards8')

function cards1(){
    content.innerHTML += `<div class="card  h-100 shadow-sm ">
          <img
            src="https://inyourshoe.com/cdn/shop/products/just-chill-printed-tee-kids-kids-regular-printed-tees-in-your-shoe-355906.jpg?v=1687863874&width=1920"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">تيشيرت Among Us أطفال بتصميم مرح وجذاب مستوحى من أجواء لعبة Among Us الشهيرة، يضيف لمسة ممتعة ومحببة لإطلالة طفلك اليومية. </p>
            <p><del>510.0$</del> 420.0$</p>
            <button id="detailss1" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details1.innerHTML = 'تمت الاضافة'
    details1.disabled = true

}

function cards2(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/12700095-20.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">طقم أطفال بيج صوف بتصميم شتوي أنيق يدي طفلك إطلالة دافئة ومريحة في الأيام الباردة مصنوع من خامة صوف ناعمة على البشرة
            </p>
            <p>360.0$</p>
            <button id="detailss2" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details2.innerHTML = 'تمت الاضافة'
    details2.disabled = true
}

function cards3(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/10200286-1-15.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">قميص كاجوال كتان بتصميم بسيط وأنيق يناسب الإطلالات اليومية والكاجول والعصرية. مصنوع من خامة كتان خفيفة تسمح بتهوية ممتازة</p>
            <p>230.0$</p>
            <button id="detailss3" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details3.innerHTML = 'تمت الاضافة'
    details3.disabled = true
    
}

function cards4(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/11200126-1-15.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">سويت شيرت بسوستة وكابيشو بتصميم عملي وعصري يناسب الإطلالات اليومية مصنوع من خامة قطنية مريحة وناعمة على البشرة</p>
            <p><del>730.0$</del> 666.0$</p>
            <!-- Button trigger modal -->
            <button id="detailss4" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details4.innerHTML = 'تمت الاضافة'
    details4.disabled = true
    
}

function cards5(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/11000109-7.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">طقم أطفال لطيف بتصميم مبهج وألوان جذابة تضيف لمسة مرح على إطلالة طفلك. مصنوع من خامة ناعمة ومريحة على البشرة الحساسة</p>
            <p><del>240.0$</del> 190.0$</p>
            <button id="detailss5" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
        animateCart()
        details5.innerHTML = 'تمت الاضافة'
        details5.disabled = true
    }

function cards6(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/10200273-17.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">قميص أولادي مزخرف بتصميم مميز يضيف لمسة أنيقة وعصرية لإطلالة طفلك. يتميز بنقوش جذابة وتفاصيل دقيقة تمنحه شكل مختلف
            </p>
            <p>210.0$</p>
            <button id="detailss6" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details6.innerHTML = 'تمت الاضافة'
    details6.disabled = true
    
}

function cards7(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/10500379-1-4.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">فستان بناتي شيك بتصميم أنيق وبسيط يدي طفلتك إطلالة مميزة ومريحة في نفس الوقت. مصنوع من خامة ناعمة وخفيفة على البشرة</p>
            <p><del>880.0$</del> 680.0$</p>
            <button id="detailss7" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details7.innerHTML = 'تمت الاضافة'
    details7.disabled = true
    
}

function cards8(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://pinkylollypop.com/wp-content/uploads/2026/02/12700103-1-2.jpg" class="card-img-top"
            alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text"> سوت اطفالي اصفر بتصميم أنيق وبسيط يدي طفلتك إطلالة مميزة ومريحة في نفس الوقت. مصنوع من خامة ناعمة وخفيفة على البشرة</p>
            <p>440.0$</p>
            <button id="detailss8" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    animateCart()
    details8.innerHTML = 'تمت الاضافة'
    details8.disabled = true
    
}

let success = document.querySelectorAll('.success');

for(let i=0;i<success.length;i++){
    success[i].onclick = function(){
        console.log('ali')
    }
}


function animateCart() {
  const cart = document.getElementById("cartIcon");

  cart.classList.add("animate");

  // نشيل الكلاس بعد ثانيتين عشان يقدر يشتغل تاني
  setTimeout(() => {
    cart.classList.remove("animate");
  }, 2000);
}