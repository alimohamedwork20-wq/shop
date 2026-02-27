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
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRxsZPM5OXQgO-m7JxHpi-0qhUlB7J0mx5NUjWP97hlNAxo-7Et8yzZg5bNR438k5sy-wePUe22GuxS5nzQbpSPmcf39AbFcG0YDL8Jo2nEPPKg6rg-YV_iioHwfReJezyVTH3Acw1R-4A&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">جاكيت بولو بتصميم كلاسيكي أنيق وخامة مريحة، مناسب للإطلالات الكاجوال والرسمية الخفيفة.
            </p>
            <h5>120.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
            </button>
          </div>
        </div>`

    details2.innerHTML = 'تمت الاضافة'
    details2.disabled = true
    animateCart()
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
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTrCaih5nUHAH6Uf5sX2wWBvp76wQ4raKsmFgKeqP60ltSytCVSIoRsI99_0qfEODceNRyx1ZhiLIdIORupyXOTSY989BC9ukEe87AcotMydF5GQjwNRSI3Yn6mgTNfF24xX_eCDA&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text"> كوتشي Balenciaga شبابي ترندي مثالي للمناسبات والحفلات بتصميم جذاب </p>
            <h5><del>350.0$</del> 300.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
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
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR12OPfqStlfHs8PnRYOZwHm_RqX__XNCnCTBsh5pyME5f3bpa9p_qiwPgGSj6hVUubCaixcKcidfb8t-pARcEpeiWsiaPS1c1UPRcZncADXsrTtle9Dauifo-D8R-yAcWFSYyf34TutQ&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">بلوزة أنيقة بخامة ناعمة وتصميم عصري، مناسبة للإطلالات الكاجوال والخروجات</p>
            <h5>110.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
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
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQDJDmEaiF7D8u2TfNWIAzYlGJsokksIh7JezmdtAkhCc0vgo_4aP644YjuoLdB7qAbZsa7opt1iFqOJAFBczPNMfE9jB3HQfqps-8hAAtD_a7rbPflIMnY7qcz8Tb-KYzrysMobgDp-g&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">جاكيت نسائي فرو دافئ وفاخر، يمنحك إطلالة أنيقة وراحة مثالية في الأيام الباردة.</p>
            <h5><del>140.0$</del> 100.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
            </button>
          </div>
        </div>`
    
    details7.innerHTML = 'تمت الاضافة'
    details7.disabled = true
    animateCart()
    
}

function cards8(){
    content.innerHTML += `<div id="cards8" class="card h-100 shadow-sm">
          <img
            src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTI6kdtKIID_XpHzWtiuoRE3WTxnNrNEogjw7kX8swQTf-92H4SvwQ2HxctLRliMT4m8mGfv5HHWn11tSN1Td4bbGnMs_4I3wqnAZEIjpgXD3MHN9OgP8gqClNvlkMEpAdGo8W6Fg&usqp=CAc"
            class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></h5>
            <p class="card-text">طقم كامل مريح وعصري، هودي دافئ مع بنطلون أنيق لإطلالة كاجوال كاملة ومميزة.</p>
            <h5>400.0$</h5>
            <button type="button" class="btn btn-primary detailss" data-bs-toggle="modal" data-bs-target="#myModal">
              اتمام الشراء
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