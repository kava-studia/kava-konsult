const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const groups=[
['Консалтинг','Аудит и реклама','M3 19V5h14M6 14l4-4 3 2 6-7M15 5h4v4M3 19h18',[
['Консультация','Разберём один вопрос и выберем следующий шаг.','Например, стоит ли запускать рекламу до открытия. Вы рассказываете о задаче, я разбираю варианты и фиксирую решение в коротком плане.'],
['Маркетинговый аудит','Проверю путь от первого контакта до заказа.','Изучу рекламу, сайт, карточки на картах и обезличенные диалоги с клиентами. Вы получите примеры проблем, приоритеты и план на 30 дней.'],
['Проверка рекламы','Сопоставлю объявления, расходы и обращения.','Проверю, куда попадает человек после клика и как учитываются заявки. Покажу, какие объявления стоит изменить и какие цифры проверить.'],
['Предложение и реклама','Сформулирую, почему клиенту стоит выбрать вас.','Сравню предложения конкурентов, выделю аргументы для разных покупателей. Подготовлю варианты объявлений и план первого теста.']]],
['Креативы и видео','Соцсети и съёмка','M4 5h12v14H4z M16 10l5-3v10l-5-3Z M7 9h5M7 12h3',[
['Креативы и соцсети','Афиши, обложки, тексты и сценарии.','Подготовлю рубрики, график публикаций и макеты под нужные площадки. Объём и число правок согласуем заранее.'],
['Видео с Кава Буффи','10 роликов за одну съёмку · 25 000 ₽','С Даниилом Буффи готовим сценарии, снимаем и монтируем. Вы получаете готовые видео в цифровом виде. Репортажи и подкасты считаем отдельно.','https://buffikava.vercel.app/#works','Смотреть ролики'],
['Дизайн для бизнеса','От меню и сертификатов до презентаций.','Оформлю материалы в стиле бренда. Подготовлю версии для печати, соцсетей и экранов.']]],
['Разработка','Сайты и автоматизация','M3 4h18v16H3zM3 8h18M10 11l-3 3 3 3M14 11l3 3-3 3',[
['Сайт или цифровое меню','Соберу посадочную страницу, каталог или меню по QR-коду.','Продумаю путь до заказа, подготовлю мобильную версию и покажу, как обновлять материалы.'],
['Автоматизация и ИИ','Уберу повторные действия из одного процесса.','Например, подготовка черновиков для нескольких площадок из одной карточки товара. Соберу тестовый сценарий, добавлю проверку человеком и сравню затраты времени.'],
['Внутреннее приложение','Рабочий инструмент для команды.','Соберу прототип под конкретную роль. Это может быть маршрут водителя, календарь контента или пульт администратора. Проверим на реальном рабочем сценарии.'],
['Bar TV OS','Запуск 15 000 ₽ · обслуживание 2 500 ₽ в месяц.','Одна программа показа на площадку. Настрою шаблоны, загружу материалы и обучу администратора. В месяц входят удалённая помощь и до двух обновлений из готовых материалов. Первый месяц с запуском — 17 500 ₽. Оборудование, монтаж и новые макеты оплачиваются отдельно.','#tv','Открыть показ']]],
['События','Партнёрства и шоу','M2 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0M10 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0',[
['Организация событий','Модный показ, гастрошоу, дегустация или открытие.','Подготовлю концепцию, смету и сценарий. Согласую выходы команды и проведу вечер. Работу ведущего, диджея и съёмку укажу отдельно.'],
['Партнёрства и коллаборации','Найду бренды с общей аудиторией.','Предложу совместный формат, согласую вклад каждого партнёра и способ оценить результат. Например, примерки магазина одежды и дегустация локальной сыроварни в одном баре.'],
['Декор, звук и свет','Проверю технику площадки и подберу недостающее.','Если звук подходит, работаем на нём. Оформление, аренду, доставку и монтаж согласуем по отдельной смете.'],
['Игры и интерактивы','Создам механику под ваш бренд и гостей.','Разработаю правила, реплики ведущего, слайды для зала и пульт. До мероприятия проверим сценарий целиком.']]]];
const cases=[
['Аудиты','Кофе Вафли','Для собственника кофейни сравнил местные сообщества и блогеров по стоимости размещения. В плане на 30 дней указал, где начать тест и по каким обращениям решать, стоит ли продолжать.','План запуска'],
['Аудиты','Restobar Flame','Для каждого вечера определил, что показать гостям до визита и в зале. Собрал афишу, темы роликов и задачи команды в календарь, по которому управляющий может проверить подготовку.','Маркетинговый разбор'],
['Аудиты','Гастробар «На Ясной»','После разбора сайта подготовил демо меню. По QR-коду гость открывает фотографию креветок на гриле, а на совместимом телефоне может рассмотреть блюдо в дополненной реальности.','Аудит и прототип'],
['Автоматизация','Доставка воды','Для «Герцог 2000» собрал приложение, в котором водитель видит следующую точку маршрута, отмечает способ оплаты и возвращается к истории заказов прямо с телефона.','Приложение VodaSP'],
['Автоматизация','Контент по проектам','Собрал в собственной системе календарь, статусы производства, планирование публикаций и отчёты для разных клиентов.','Кава СММ'],
['События','Maybe Day','Вместе с MAYBE собрали 21 гостя. Координировал партнёров, вёл вечер и играл диджейский сет. Для четырёх розыгрышей подготовил пульт и графику.','Модный вечер'],
['События','День рождения бара','К 12 декабря 2026 года подготовил 47 экранов для «Ясной». Выставка, дегустация и 50 конвертов сменялись заставкой караоке по расписанию.','Программа экранов'],
['События','Новогодние вечера Flame','Согласовал выходы артистов и розыгрыши, написал детектив с уликами для гостей. Для телевизоров разработал показ меню, афиш и промокодов.','Ведение и Bar TV OS'],
['Креативы','МурМилка','Показал на видео дорогу от входа в торговые ряды до прилавка Г-10. Подготовил ролики о камамбере, ассортименте и подарочных наборах.','Видео и навигация'],
['Креативы','Импорт автомобилей','Для AUTOCOST подготовил три варианта совместной рекламы с автомойкой и афишу для коллаборации со спортивным клубом.','Партнёрская реклама'],
['Креативы','Бамбиниум','Собрал для двух соцсетей семь видео и шесть фотокомпозиций о занятиях. Оформил расписания и материалы с персонажем детского сада.','13 материалов'],
['Креативы','Земли ПРО','Адаптировал объявления для пяти городов. Разделил предложения для тех, кому нужно открыть компанию, и тех, кто ищет юридический адрес.','Тексты объявлений'],
['Разработка','Будем знакомы','Собрал страницу клуба живого общения. Посетитель выбирает встречу и переходит к подготовленному сообщению для организатора.','Сайт события'],
['Разработка','МЕСТО','Разобрал путь клиента от выбора складской ячейки до запроса. Подготовил описание услуги и прототип страницы хранения вещей.','Прототип'],
['Разработка','НАДО ПРАЗДНИК','Проработал сценарий создания события, подбора команды, распределения задач и ведения сметы.','Прототип сервиса'],
['Разработка','Студия Радио','Создал демонстрацию браузерного радио с восемью каналами и отдельным режимом для водителя.','Демо веб-приложения'],
['Креативы','Кава Буффи','Вместе с Даниилом Буффи собрали серию роликов для Flame. На сайте команды можно посмотреть шесть готовых работ.','Видеопроизводство','https://buffikava.vercel.app/#works'],
['События','Без сети','Разработал правила карточной игры для компании, роли персонажей и механику взаимодействия карт.','Игровой прототип']];
function active(sel,n){all(sel).forEach((b,j)=>b.setAttribute('aria-pressed',j===n))}
function service(i){active('.choice',i);$('#items').replaceChildren();groups[i][3].forEach(([name,desc,body,url,caption])=>{
const b=document.createElement('button');b.className='service';b.innerHTML='<b>'+name+'</b><span>'+desc+'</span><i>↗</i>';
b.onclick=()=>{$('#more').innerHTML='<small>'+groups[i][0]+'</small><h3>'+name+'</h3><p>'+desc+'</p><p>'+body+'</p>'+(url?'<p><a id="example" href="'+url+'">'+caption+' ↗</a></p>':'')+'<a class="btn" href="mailto:juri.kava@yandex.ru?subject='+encodeURIComponent(name)+'">Обсудить по почте ↗</a>';if(url)$('#example').onclick=()=>$('#detail').close();$('#detail').showModal()};$('#items').append(b)})}
groups.forEach(([n,d,icon],i)=>{let b=document.createElement('button');b.className='choice';b.innerHTML='<span class="head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg><span>↘</span></span><span><b>'+n+'</b><em>'+d+'</em></span>';b.onclick=()=>service(i);$('.choices').append(b)});service(0);
const media=$('#media'),content=$('#content'),detail=$('#detail'),spot=$('#spot video'),tv=$('#tv');
const pic=n=>n.startsWith('flame-0')?'portfolio/'+n+'.webp':'media/'+n+'.webp',movies=[
['birthday','День рождения «На Ясной»','00:36 · со звуком'],
['menu','Новинки меню','00:12'],
['route','Путь до «МурМилки»','00:46'],
['ether','Эфир Maybe Day','00:24 · фрагмент'],
['cheese','От входа до прилавка','00:11'],
['newyear','Открытие Flame','00:06']];
let channel=0,position=0,bar=null,loading,clock,playing=false;
const channelData=[
[['may','Maybe Day'],['disco','Танцпол'],['rose','Дресс-код'],['camera','Фотозона']],
[],
[[2,'Живой вокал'],[5,'Банкеты'],[6,'Фотозона'],[7,'Новогоднее шоу']].map(([n,t])=>['flame-'+n,t])];
function loadBar(){if(!loading)loading=new Promise((resolve,reject)=>{let script=document.createElement('script');script.src='bar.js';script.onload=()=>{try{bar=buildBar($('#board'));channelData[1]=bar.mixed;bar.mixed.forEach((s,i)=>$('#scene').add(new Option((i+1)+' · '+s.t,i)));resolve()}catch(e){reject(e)}};script.onerror=reject;document.head.append(script)});return loading}
function run(){clearInterval(clock);$('#pause').textContent=playing?'Ⅱ':'▶';$('#pause').setAttribute('aria-label',playing?'Пауза':'Воспроизвести');if(playing&&!document.hidden)clock=setInterval(()=>step(1),12000)}
function step(d){let arr=channelData[channel];if(!arr.length)return;position=(position+d+arr.length)%arr.length;let s=arr[position];$('#board').hidden=channel!==1;$('#screen').hidden=channel===1;$('#barTools').hidden=channel!==1;
if(channel===1){bar.draw(s);$('#scene').value=position;$('#tvtitle').textContent='Гастробар «На Ясной»'}
else{$('#screen img').src=pic(s[0]);$('#screen img').alt=s[1];$('#tvtitle').textContent=channel===0?'Maybe Day':'Restobar Flame'}
$('#num').textContent=(position+1)+' / '+arr.length;active('#sources button',channel);run()}
async function tune(i,start=0){if(i===3)return quiz(0);if(i===1&&!bar){$('#tvtitle').textContent='Загружаю эфир…';try{await loadBar()}catch{$('#tvtitle').textContent='Эфир недоступен';loading=null;return}}channel=i;position=start;playing=false;step(0)}
all('[data-channel]').forEach((b,i)=>b.onclick=()=>tune(i));$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);$('#pause').onclick=()=>{playing=!playing;run()};$('#scene').onchange=e=>tune(1,+e.target.value);
all('[data-jump]').forEach(b=>b.onclick=()=>tune(1,({envelope:1,photo:3,halloumi:11,karaoke:43})[b.dataset.jump]));
function toTV(i,pos){if(detail.open)detail.close();tune(i,pos);tv.scrollIntoView({block:'center'})}
$('#gotoY').onclick=()=>toTV(1,1);$('#expand').onclick=async()=>{if(document.fullscreenElement)return document.exitFullscreen();if(tv.classList.contains('large'))return tv.classList.remove('large');try{await tv.requestFullscreen()}catch{tv.classList.add('large')}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')tv.classList.remove('large');if($('dialog[open]')||!(document.fullscreenElement||tv.classList.contains('large')||tv.contains(e.target)))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
document.addEventListener('visibilitychange',run);step(0);
for(let n=2;n<8;n++)movies.push(['flame-0'+n,'Flame / 0'+n,'Кава Буффи']);
let resume=false;
function pop(html){if(!media.open){resume=!spot.paused;spot.pause();media.showModal()}content.innerHTML=html;media.scrollTop=0}
media.onclose=()=>{content.replaceChildren();if(resume)spot.play().catch(()=>{})};
function film(i){let [file,title,time]=movies[i];if(i>=6){pop('<video controls autoplay playsinline src="https://buffikava.vercel.app/portfolio/'+file+'.mp4" poster="'+pic(file)+'"></video><p><a href="https://buffikava.vercel.app/#works">Кава Буффи · '+title+' ↗</a></p>');return}pop('<video controls autoplay playsinline '+(file==='ether'?'class="wide"':'')+' src="media/'+file+'.mp4" poster="'+pic(file)+'"></video><p>'+title+' · '+(i===0?time:time+' · без звука')+'</p>')}
$('#headline').onclick=()=>film(0);
function toggleSpot(){let b=$('#spotplay');b.textContent=spot.paused?'▶':'Ⅱ';b.setAttribute('aria-label',spot.paused?'Включить видео':'Пауза видео')}
spot.onplay=spot.onpause=toggleSpot;if(matchMedia('(prefers-reduced-motion: reduce)').matches){spot.autoplay=false;spot.pause()}toggleSpot();$('#spotplay').onclick=()=>spot.paused?spot.play():spot.pause();
movies.forEach(([file,title,time],i)=>{let b=document.createElement('button');b.className='clip';b.innerHTML='<img loading="lazy" src="'+pic(file)+'" alt=""><span><small>'+time+'</small>'+title+'</span>';b.onclick=()=>film(i);$('#movies').append(b)});
for(const [id,d] of [['left',-1],['right',1]])$('#'+id).onclick=()=>$('#movies').scrollBy({left:d*($('.clip').offsetWidth+16),behavior:'smooth'});
function quiz(group,n=0){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});tv.classList.remove('large');
let [q,a,comment,x,y]=packs[group][n],labels=['Правда или ложь','Угадай фильм','Флаги','Что ответишь?'],choices=[['Правда','Ложь'],[x,y],['Красный','Зелёный'],['Ответ ведущего']][group];
pop('<div class="quiz"><div class="playtabs">'+labels.map(t=>'<button>'+t+'</button>').join('')+'</div><h3>'+q+'</h3><div class="meta">Maybe Day　/　'+(n+1)+' из '+packs[group].length+'</div><div class="page">'+choices.map(t=>'<button>'+t+'</button>').join('')+'</div><div id="reply" aria-live="polite"></div></div>');
active('.playtabs button',group);all('.playtabs button').forEach((b,i)=>b.onclick=()=>quiz(i));all('.quiz .page button').forEach((b,i)=>b.onclick=()=>{
let answer=group===0?(choices[i]===a):group===1?(+a[0]===i+1):null;
all('.quiz .page button').forEach(k=>k.disabled=true);$('#reply').innerHTML='<p><b>'+(answer===null?'':answer?'Верно. ':'Ответ: ')+a+'</b></p><p>'+comment+'</p><button class="btn">'+(n===packs[group].length-1?'Следующая игра':'Дальше')+' →</button>';$('#reply button').onclick=()=>n===packs[group].length-1?quiz((group+1)%4):quiz(group,n+1);
})}
$('#play').onclick=()=>quiz(0);$('#ar').onclick=()=>location.assign('https://gastrobar-audit.vercel.app/ar/');
cases[0][2]='В рекламе кофейни было видно, сколько людей открыли публикацию. Сколько дошли до стойки, оставалось неизвестным. В план на 30 дней я заложил отдельный код для каждой площадки и учёт визитов на кассе.';
cases[5][2]='На один вечер гастробар стал примерочной, фотостудией и танцполом. Мы с MAYBE собрали 21 гостя. Я вёл программу, координировал партнёров и собрал пульт, на котором ведущий видит ответ раньше зала.';
cases[6][2]='Днём гости узнавали улицы Сергиева Посада на 30 фотографиях и пробовали сыры. Вечером экран переключался на караоке. В программе 47 позиций, включая меню и розыгрыш 50 конвертов.';
cases.push(['События','Кава МС','От первого знакомства с залом до танцев. В портфолио есть фрагменты свадьбы, корпоратива и работы с гостями.','Ведущий и диджей','https://kavamc.vercel.app/']);
const assets=[
['Цена визита','Кофе Вафли · Аудит','test'],
['night','Афиша','win:Сертификат','v6','v7','https://flame-peach-six.vercel.app/|Сайт ресторана'],
['shrimp','Креветки гриль','https://gastrobar-audit.vercel.app/ar/|Посмотреть блюдо в 3D','y'],
['water','Визуал проекта','delivery'],
['План публикаций','От идеи до отчёта','planning'],
['may','Афиша на экране','poster:Вертикальная афиша','game','v3','m'],
['letter','Конверт','view:Интерьер бара','food:Кухня','invite:Афиша розыгрыша','wall:Карта выставки','mic:Афиша караоке','v0','v1','y'],
['flame-7','Заставка','win:Сертификат','night:Афиша','f','v5'],
['gift','Подарочный набор','v2','v4','milk'],
['auto','Макет футболок'],
['schedule','Расписание группы'],
['land','Карточка для Авито'],
['club','Афиши','brand:Фирменный стиль','https://budem-znakomy.vercel.app/|Открыть сайт'],
['МЕСТО','Выбор ячейки','https://mesto-storage-aleksandrov.vercel.app/|Смотреть сайт'],
['Смета события','Команда и расходы','budget'],
['Студия Радио','8 каналов','https://studia-radio.vercel.app/|Открыть радио'],
['flame-02','Обложка ролика','v6','v7','v8','v9','v10','v11'],
['hand','Игровое поле','deck:Вариант раскладки'],
['concert','Афиша','v0']];
const order=[5,6,8,2,7,0,9,12,17,3,4,16,1,11,10,13,14,15,18];
const toolsList={game:['Сыграть',()=>quiz(0)],y:['Эфир бара',()=>toTV(1,0)],m:['Экраны Maybe Day',()=>toTV(0,0)],milk:['Дегустация',()=>toTV(1,11)],f:['Экраны Flame',()=>toTV(2,0)]};
const samples={
test:['Как сравнить площадки','Одинаковое предложение, разные коды. Пример на условных цифрах.','Площадка А · 5 000 ₽ / 20 визитов = 250 ₽ за визит','Площадка Б · 3 000 ₽ / 6 визитов = 500 ₽ за визит','На второй площадке дешевле публикация. На первой вдвое дешевле один визит.'],
delivery:['Маршрут водителя','Демонстрация на условных адресах','01 · Центральная, 1 → 2 бутыли · Оплата картой','02 · Парковая, 5 → 1 бутыль · Наличные','После отметки об оплате точка переходит в историю.'],
planning:['Как проходит один ролик','Пример процесса для «МурМилки»','Задача · Показать дорогу до прилавка Г-10','Съёмка · Вход, центральный ряд, ориентир справа','Монтаж · Подписи к поворотам, обложка, вертикальная версия','Публикация · Согласование, выбор площадок и даты, проверка выхода'],
budget:['Смета вечера','Пример структуры на условных цифрах','Ведение · 18 000 ₽','Видео · 25 000 ₽','Звук площадки · 0 ₽','Итого · 43 000 ₽ до дополнительных расходов']};
const covers=new Set(['Цена визита','План публикаций','МЕСТО','Смета события','Студия Радио']);
function project(i){
let [cat,title,desc,type,url]=cases[i],[cover,label,...rest]=assets[i];$('#more').innerHTML='<small>'+type+'</small><h3>'+title+'</h3><p>'+desc+'</p><div class="resources"></div><div class="page"><button aria-label="Предыдущий проект">←</button><span>Другие проекты</span><button aria-label="Следующий проект">→</button></div>';
let resources=$('.resources');if(!covers.has(cover))rest.unshift(cover+':'+label);if(url)rest.push(url+'|Открыть портфолио');
rest.forEach(k=>{let b;if(k.startsWith('https://')){b=document.createElement('a');let [href,t]=k.split('|');b.href=href;b.textContent=t+' ↗'}else{b=document.createElement('button');if(toolsList[k]){[b.textContent,b.onclick]=toolsList[k]}else if(samples[k]){b.textContent='Пример разбора';b.onclick=()=>pop('<article class="sample"><small>Иллюстрация к проекту</small><h3>'+samples[k][0]+'</h3>'+samples[k].slice(1).map(l=>'<p>'+l+'</p>').join('')+'</article>')}else if(/^v\d+$/.test(k)){let n=+k.slice(1);b.textContent='▶ '+movies[n][1];b.onclick=()=>film(n)}else{let [file,t]=k.split(':');b.textContent=t+' ↗';b.onclick=()=>pop('<img src="'+pic(file)+'" alt="'+t+'"><p>'+t+'</p>')}}resources.append(b)});
all('#detail .page button').forEach((b,j)=>b.onclick=()=>project(order[(order.indexOf(i)+order.length+(j?1:-1))%order.length]));if(!detail.open)detail.showModal();detail.scrollTop=0}
const cats=['Все',...new Set(cases.map(c=>c[0]))];
function filter(i){active('#filters button',i);$('#gallery').replaceChildren();for(let j of order){let [cat,title,desc,type]=cases[j];if(i&&cat!==cats[i])continue;let [key,caption]=assets[j];let b=document.createElement('button');b.className='project';b.innerHTML='<span class="cover">'+(covers.has(key)?'<span class="type"><small>'+caption+'</small><strong>'+key+'</strong><i></i><i></i><i></i></span>':'<img loading="lazy" src="'+pic(key)+'" alt="'+caption+'">')+'</span><b>'+title+' ↗</b><span class="sub">'+type+'</span>';b.onclick=()=>project(j);$('#gallery').append(b)}$('#amount').textContent=$('#gallery').children.length}
cats.forEach((t,i)=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>filter(i);$('#filters').append(b)});filter(0);
all('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal());all('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());
