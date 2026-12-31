
(()=>{
const lang=document.body.dataset.lang,
ru=lang==='ru',
L=ru?['Русский','Английский','Украинский','Белорусский','Грузинский','Узбекский','Казахский','Норвежский (букмол)']:['Russian','English','Ukrainian','Belarusian','Georgian','Uzbek','Kazakh','Norwegian (Bokmål)'];
const $=id=>document.getElementById(id);
let quote=null,quoteDone=false;

const msg={
choose:ru?'Выберите параметры для расчёта стоимости.':'Choose parameters to calculate the price.',
same:ru?'Выберите два разных языка.':'Choose two different languages.',
unavailable:ru?'Курсы криптовалют временно недоступны. Попробуйте позднее.':'Cryptocurrency rates are temporarily unavailable. Please try again later.',
copied:ru?'Текст заказа скопирован. Создайте письмо на work@perevod.click и вставьте текст.':'Order text copied. Create an email to work@perevod.click and paste the text.',
fail:ru?'Буфер обмена недоступен. Скопируйте текст вручную.':'Clipboard unavailable. Please copy the text manually.'
};

function fill(a,b,x=0,y=1){
  a.innerHTML='';
  b.innerHTML='';
  L.forEach((v,i)=>{
    a.add(new Option(v,i));
    b.add(new Option(v,i));
  });
  a.value=String(x);
  b.value=String(y);
}

function update(){
  let ok=src.value!==dst.value&&/^[1-9]\d*$/.test(pages.value)&&Number.isSafeInteger(+pages.value);
  if(!ok){
    $('price').textContent='$—';
    $('calcHint').textContent=msg.choose;
    $('cryptoArea').hidden=true;
    return;
  }
  let usd=+pages.value*3.2;
  $('price').textContent='$'+usd.toFixed(2);
  $('calcHint').textContent=`${pages.value} × $3.20 = $${usd.toFixed(2)}`;
  if(quote)showCrypto(usd);
}

const src=$('calcSource'),
dst=$('calcTarget'),
pages=$('pageCount'),
a=$('sourceLang'),
b=$('targetLang');

fill(a,b);
fill(src,dst);

function sync(){
  src.value=a.value;
  dst.value=b.value;
  $('directionStatus').textContent=L[+a.value]+' → '+L[+b.value];
  update();
}

a.onchange=()=>{
  if(a.value===b.value)b.value=String((+a.value+1)%8);
  sync();
};

b.onchange=()=>{
  if(a.value===b.value)a.value=String((+b.value+1)%8);
  sync();
};

$('swapLanguages').onclick=()=>{
  let x=a.value;
  a.value=b.value;
  b.value=x;
  sync();
};

src.onchange=()=>{
  if(src.value===dst.value)dst.value=String((+src.value+1)%8);
  update();
};

dst.onchange=()=>{
  if(src.value===dst.value)src.value=String((+dst.value+1)%8);
  update();
};

pages.oninput=()=>{
  pages.value=pages.value.replace(/[^\d]/g,'');
  update();
};

function showCrypto(total){
  if(!quote)return;
  let arr=[['USDT','tether'],['USDC','usd-coin'],['BTC','bitcoin'],['ETH','ethereum'],['TON','the-open-network']];
  $('cryptoValues').innerHTML='';
  arr.forEach(([sym,id])=>{
    let rate=quote[id]?.usd;
    if(rate>0){
      let d=document.createElement('div'),v=total/rate;
      d.innerHTML=`<b>${sym}</b><span>${v<.0001?v.toPrecision(4):v.toLocaleString(undefined,{maximumFractionDigits:6})}</span>`;
      $('cryptoValues').append(d);
    }
  });
  $('cryptoArea').hidden=false;
}

async function loadQuotes(){
  if(quoteDone)return;
  quoteDone=true;
  try{
    let r=await fetch('https://api.coingecko.com/api/v3/simple/price?ids=tether%2Cusd-coin%2Cbitcoin%2Cethereum%2Cthe-open-network&vs_currencies=usd');
    if(!r.ok)throw Error();
    quote=await r.json();
    $('quoteTime').textContent=(ru?'Получено: ':'Retrieved: ')+new Date().toLocaleString();
    update();
  }catch(e){
    $('cryptoArea').hidden=true;
    let p=document.createElement('p');
    p.className='muted';
    p.textContent=msg.unavailable;
    $('cryptoArea').after(p);
  }
}

function emailText(){
  let n=/^[1-9]\d*$/.test(pages.value)?pages.value:(ru?'не указано':'not specified'),
  valid=n!==(ru?'не указано':'not specified')&&src.value!==dst.value,
  price=valid?'$'+(+n*3.2).toFixed(2):(ru?'не рассчитана':'not calculated');
  let crypto='';
  if(quote&&valid){
    [['USDT','tether'],['USDC','usd-coin'],['BTC','bitcoin'],['ETH','ethereum'],['TON','the-open-network']].forEach(([s,k])=>{
      if(quote[k]?.usd)crypto+=`${s}: ${(n*3.2/quote[k].usd).toPrecision(7)}\n`;
    });
  }
  return `${ru?'Запрос на перевод':'Translation request'}\n\n${ru?'Языковая пара':'Language pair'}: ${L[+src.value]} → ${L[+dst.value]}\n${ru?'Услуга':'Service'}: ${ru?'Письменный перевод с сертификатом переводчика':'Written Translation with Translator’s Certificate'}\n${ru?'Расчётные страницы':'Billable pages'}: ${n}\n${ru?'Расчётная страница':'Billable page'}: ${ru?'одна физическая страница A4 или разворот из двух страниц':'one physical A4 page or a two-page spread'}\n${ru?'Тариф':'Rate'}: $3.20\n${ru?'Формула':'Formula'}: $3.20 × ${n} = ${price}\n${ru?'Предварительная стоимость':'Preliminary estimate'}: ${price}\n${ru?'Криптовалютные эквиваленты':'Crypto equivalents'}:\n${crypto||msg.unavailable}\n${ru?'Срок':'Turnaround'}: ${ru?'до 7 рабочих дней':'up to 7 working days'}\n${ru?'Расчёт предварительный. Итоговая стоимость подтверждается после просмотра документов.':'This estimate is preliminary. Final price is confirmed after document review.'}\n${ru?'Я самостоятельно приложу PDF-документы к письму.':'I will attach PDF documents to this email manually.'}\nhttps://perevod.click\n\n${ru?'Отправка запроса не является подтверждением заказа. Заказ принимается в работу после согласования стоимости, условий и получения необходимых документов.':'Sending this enquiry does not confirm an order. Work starts after the price, conditions and required documents are agreed.'}\n\n${ru?'С уважением, Константин':'Kind regards, Konstantin'}\nPerevod.click`;
}

function mailto(){
  let body=emailText();
  return 'mailto:work@perevod.click?subject='+encodeURIComponent(ru?'Запрос на перевод — Perevod.click':'Translation request — Perevod.click')+'&body='+encodeURIComponent(body);
}

$('orderButton').onclick=e=>{
  e.preventDefault();
  location.href=mailto();
  $('mailInstructions').hidden=false;
};

$('copyOrder').onclick=async()=>{
  try{
    await navigator.clipboard.writeText('work@perevod.click\n\n'+emailText());
    $('orderNotice').textContent=msg.copied;
  }catch(e){
    $('orderNotice').textContent=msg.fail;
  }
  $('orderNotice').hidden=false;
};

$('closeNotice').onclick=()=>$('mailInstructions').hidden=true;

document.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(btn.dataset.copy);
    $('copyStatus').textContent=ru?'Адрес скопирован.':'Email address copied.';
  }catch(e){
    $('copyStatus').textContent=msg.fail;
  }
});

document.querySelectorAll('[data-lang-link]').forEach(x=>x.onclick=e=>{
  e.preventDefault();
  localStorage.setItem('pc-language',x.dataset.langLink);
  sessionStorage.setItem('pc-pos',JSON.stringify({
    y:scrollY,
    hash:location.hash,
    s:a.value,
    t:b.value,
    n:pages.value,
    quote,
    qt:$('quoteTime').textContent
  }));
  location.href=x.href;
});

try{
  let old=JSON.parse(sessionStorage.getItem('pc-pos'));
  if(old){
    sessionStorage.removeItem('pc-pos');
    fill(a,b,+old.s,+old.t);
    fill(src,dst,+old.s,+old.t);
    pages.value=old.n||'';
    if(old.quote){
      quote=old.quote;
      quoteDone=true;
      $('quoteTime').textContent=old.qt;
      showCrypto(+pages.value*3.2);
    }
    sync();
    setTimeout(()=>{
      if(old.hash&&document.querySelector(old.hash))document.querySelector(old.hash).scrollIntoView();
      else scrollTo(0,old.y);
    },30);
  }
}catch(e){}

const nav=$('nav'),menu=$('menuToggle');

menu.onclick=()=>{
  let on=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',on);
};

nav.querySelectorAll('a').forEach(x=>x.onclick=()=>nav.classList.remove('open'));

document.addEventListener('keydown',e=>{
  if(e.key==='Escape')nav.classList.remove('open');
});
  $('clearCalc').onclick=()=>{
  fill(a,b,0,1);
  fill(src,dst,0,1);

  pages.value='';

  $('cryptoArea').hidden=true;
  $('cryptoValues').innerHTML='';

  $('price').textContent='$—';
  $('calcHint').textContent=msg.choose;

  sync();
};

  
$('year').textContent=new Date().getFullYear();

window.addEventListener('scroll',()=>$('toTop').style.display=scrollY>450?'block':'none');

$('toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});

sync();
loadQuotes();

})();
