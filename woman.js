var $grid = $('.xgrid').isotope({});
// filter items on button click

$('.filter-button-group').on('click', 'button', function () {
  var filterValue = $(this).attr('data-filter');
  $grid.isotope({ filter: filterValue });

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

function cards1() {
  content.innerHTML += `<div class="card  h-100 shadow-sm ">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbLB3TfHUCaxN1Y-OddGvLl237A7Ll21BRejEfUpIcwA&s"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">هودي نسائي BROOKLYN مصنوع من خامة قطنية ناعمة ومريحة بتوفر دفء مناسب للاستخدام اليومي، سواء في الخروجات أو الجامعة..</p>
            <p><del>510.0$</del> 420.0$</p>
            <button id="detailss1" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
  details1.innerHTML = 'تمت الاضافة'
  details1.disabled = true
  animateCart()
}

function cards2() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR7v7mc_H7MaNZ0nq_tSULfDBzramOLzJaxTI5BNzt8feXC55eMStm3oogsopAz4kX8_XiHRBC26hLB7QK2tKWxviunBAei1V9ejJ5FqrMc2ibZ_zWieMWy4xu5tC3EeF3PFog9VGdY_g&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بنطلون جينز بخصر متوسط وأرجل واسعة   يتميز بتصميم عصري يجمع بين الأناقة والراحة، ويديكي إطلالة ملفتة بطابع كاجوال راقي.
            </p>
            <p>360.0$</p>
            <button id="detailss2" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details2.innerHTML = 'تمت الاضافة'
  details2.disabled = true
  animateCart()
}

function cards3() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://www.mytheresa.com/media/1094/1238/100/2f/P00989279.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">كت ناسئي جذاب بخامه عاليه الجود مناسب للحفلات والخروجات مصنوع يمنحك استطاله عاليه يضيف لمسة دافئة ومميزة</p>
            <p>230.0$</p>
            <button id="detailss3" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details3.innerHTML = 'تمت الاضافة'
  details3.disabled = true
  animateCart()
}

function cards4() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSx_VsimaKijTy3h5_Fgem1jQbeT434EPAwsETkemCtM1x1R6EiTqmnFf8nCxMV9n9rOdzWFAncdB2vW6FA6uFpz8r8Fq0NhP_3gOHdMkMKqWT1In3dz9xMSyhlak0Ub_Bih65LoVXs4g&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text"> جاكيت جينز نسائي بتصميم كلاسيكي عصري يناسب كل المواسم ويديكي إطلالة كاجوال أنيقة من غير مجهود مصنوع من خامة مريحة وعملية</p>
            <p><del>730.0$</del> 666.0$</p>
            <!-- Button trigger modal -->
            <button id="detailss4" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details4.innerHTML = 'تمت الاضافة'
  details4.disabled = true
  animateCart()

}

function cards5() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://sc04.alicdn.com/kf/H5560d770029d4a8b82a8cdcc070353a0a.jpg"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text"> جاكيت نسائي صوف بتصميم أنيق يضيف لمسة راقية ودافئة لإطلالتك في الأجواء الباردة. مصنوع من خامة صوف ناعمة وعالية الجودة</p>
            <p><del>920.0$</del> 820.0$</p>
            <button id="detailss5" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details5.innerHTML = 'تمت الاضافة'
  details5.disabled = true
  animateCart()
}

function cards6() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
          src="https://www.mytheresa.com/media/1094/1238/100/6f/P00878758.jpg"            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">هودي نسائي بني بتصميم كاجوال أنيق يضيف لمسة دافئة وهادئة لإطلالتك اليومية مصنوع من خامة قطنية ناعمة ومريحة
            </p>
            <p>380.0$</p>
            <button id="detailss6" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details6.innerHTML = 'تمت الاضافة'
  details6.disabled = true
  animateCart()

}

function cards7() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img src="https://m.media-amazon.com/images/I/31qJxPOAncL._AC_.jpg" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بنطلون ليغينغز بتصميم عملي ومريح يناسب الاستخدام اليومي والأنشطة المختلفة مصنوع من خامة مرنة عالية الجودة بتوفر حرية حركة كاملة</p>
            <p><del>550.0$</del> 480.0$</p>
            <button id="detailss7" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details7.innerHTML = 'تمت الاضافة'
  details7.disabled = true
  animateCart()

}

function cards8() {
  content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
          src="https://d1gpzof0viq1mp.cloudfront.net/products/07152024195619669554b34dd3e.jpg"class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">طقم شورت نسائي صيفي بيسبول بتصميم رياضي عصري يديكي إطلالة شبابية  مكون من تيشيرت مريح بطابع بيسبول مع شورت خفيف بخامة ناعمة
            </p>
            <p>440.0$</p>
            <button id="detailss8" type="button" class="btn btn-primary detailss" data-bs-toggle="modal"
              data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`

  details8.innerHTML = 'تمت الاضافة'
  details8.disabled = true
  animateCart()

}

let success = document.querySelectorAll('.success');

for (let i = 0; i < success.length; i++) {
  success[i].onclick = function () {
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