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
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-zmrrpGvJqb4OGRXzodHAWMInO-hJUasVzA&s"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">جاكيت بامب بتصميم عصري وخامة دافئة، يمنحك إطلالة شبابية أنيقة ومريحة في الأجواء
              الباردة.</p>
            <h5><del>200.0$</del> 150.0$</h5>
            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
            </button>
          </div>
        </div>`
    details1.innerHTML = 'تمت الاضافة'
    details1.disabled = true
    animateCart()
}

function cards2(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://m.media-amazon.com/images/I/517A56eFU7L._AC_SX466_.jpg"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">سترة مقاومة للماء بسحاب وغطاء للرأس،  يمنحك إطلالة شبابية أنيقة ومريحة في الأجواء الباردة.
            </p>
            <p>160.0$</p>
            <button id="detailss2" type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#exampleModal">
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
          <img
            src="data:image/jpeg;base64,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"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بنطلون أوفر سايز قطن مريح بتصميم جذاب و عصري مناسب للإطلالات الكاجو اليومية.</p>
            <h5>150.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
            </button>
          </div>
        </div>`
    
    details3.innerHTML = 'تمت الاضافة'
    details3.disabled = true
    animateCart()
}

function cards4(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQetyi9B-HIUG6LXQqkPOG-48RiId_GCpQYLRqE0oc5OuXQNTcuceqZ-JeOi6fJWVY7kcz7vhrvkOeheH7HFnq7vDf9lJzajJm_4dwiwZ_ehyZii7W-ndLs3pwIP1fYF8eZEj_oRRc_&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بنطلون أوفر سايز قطن بقصّة واسعة بتصميم جذاب وخامة عالية الجودة لراحة وأناقة طوال
              اليوم.</p>
            <h5><del>130.0$</del> 99.00$</h5>
            <!-- Button trigger modal -->
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
            </button>
          </div>
        </div>`
    
    details4.innerHTML = 'تمت الاضافة'
    details4.disabled = true
    animateCart()
}

function cards5(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://images-na.ssl-images-amazon.com/images/I/51HLSZzPxqL._SL500_._AC_SL500_.jpg"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text"> جاكيت بيسبول للرجال من فوكاس - لون نبيذي, يمنحك إطلالة شبابية أنيقة ومريحة في الأجواء الباردة., XL</p>
            <p><del>350.0$</del> 300.0$</p>
            <button id="detailss5" type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    
        details5.innerHTML = 'تمت الاضافة'
        details5.disabled = true
        animateCart()
    }

function cards6(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="data:image/webp;base64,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"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">جاكيت بولو بتصميم كلاسيكي أنيق وخامة مريحة، مناسب للإطلالات الكاجوال والرسمية الخفيفة.</p>
            <p>140.0$</p>
            <button id="detailss6" type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    
    details6.innerHTML = 'تمت الاضافة'
    details6.disabled = true
    animateCart()
}

function cards7(){
    content.innerHTML += `<div class="card h-100 shadow-sm">
          <img
            src="https://m.media-amazon.com/images/I/61IrEgdqMZL._AC_SY679_.jpg"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">هودي سبايدر مستورد بخامه  قطنيه بشكل جذاب ونيق وخامة مريحة، مناسب للخروجات والاطالات</p>
            <p><del>750.0$</del> 640.0$</p>
            <button id="detailss7" type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    
    details7.innerHTML = 'تمت الاضافة'
    details7.disabled = true
    animateCart()
}

function cards8(){
    content.innerHTML += `<div  class="card h-100 shadow-sm">
          <img
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS-xnzeMtUVZtrWteDi5U4Dq5nX96p_WNiIxrYnOHbgezDFoVfsfG5qK7QdmFD1A8pQReXSlwuiWV8GcFtW0aHDk41gXJP3wFZag-3ZilEjo1XQiywcmrGZi3_o1IsaV5tY1O945ajG&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
            class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بنطلون جينز باجي مستورد مصنوع باجود الخامات النقيه تم صنعه بشكل جذاب مناسب للخروجات .</p>
            <p>400.0$</p>
            <button id="detailss8" type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              تفاصيل المنتج
            </button>
          </div>
        </div>`
    
    details8.innerHTML = 'تمت الاضافة'
    details8.disabled = true
    animateCart()
    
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