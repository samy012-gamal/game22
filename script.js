// استدعاء
const player=document.getElementById("player")
const block=document.getElementById("block")
let score=0
const scorelemnt=document.getElementById("score")
// ... الكود بتاعك
// استدعاء الأزرار الجديدة
const leftBtn = document.getElementById("left-btn");
const rightBtn = document.getElementById("right-btn");
// السرعه الاصليه
 const orihnalspead=2;
//  السرعه اللي هتذيد
 const speadincrease=0.2
// لتحريك السهم شمال
function moveleft(){
  const curleft=parseInt(window.getComputedStyle(player).getPropertyValue('left'))
  if(curleft<=0)return;
  const newleft=curleft-100;
  player.style.left=newleft+"px"
}
// لتحريك السهم يمين
function moveright(){
  const curleft=parseInt(window.getComputedStyle(player).getPropertyValue('left'))
    if(curleft>=200)return;
  const newleft=curleft+100;
  player.style.left=newleft+"px"
}
// هحرك السهم انهي ناحيه
document.addEventListener("keydown",(event)=>{
  if(event.key=="ArrowLeft")moveleft()
    else if(event.key=="ArrowRight")moveright()
      else if(event.key == "p" || event.key == "P") togglePause()
})
if (leftBtn && rightBtn) {
    leftBtn.addEventListener('touchstart', moveleft);
    rightBtn.addEventListener('touchstart', moveright);
    // لدعم النقر بالماوس على الأزرار الافتراضية
    leftBtn.addEventListener('mousedown', moveleft);
    rightBtn.addEventListener('mousedown', moveright);
}


//  نزول القطعه من اي ناحيه
block.addEventListener("animationiteration",()=>{
  const randpos=Math.floor((Math.random()*3))*100;
  block.style.left=randpos+"px"
  score++
  scorelemnt.innerHTML=`score:${score}`
  // ذياده السرعه كل 5 دورات
  if(score > 0 && score % 5 === 0){
    let currentDuration=parseFloat(window.getComputedStyle(block).getPropertyValue('animation-duration'))
    if(currentDuration - speadincrease >= 0.5){ // السرعه مش تذيد عن كدا يعني ها لو2-0.2=1.8وهكذا
      const newduration=currentDuration - speadincrease; //2-0.2=1.8 وهكذا
        block.style.animationName='none'
      block.style.animationDuration=`${newduration}s`
      // console.log(`spead:${newduration}s`)
      setTimeout(()=>{
  block.style.animationName='moveDown'
      },0)
    }
  }


})
// اختبار التصادم
setInterval(()=>{
let playerleft=parseInt(window.getComputedStyle(player).getPropertyValue('left'))
let blockleft=parseInt(window.getComputedStyle(block).getPropertyValue('left'))
let blocktop=parseInt(window.getComputedStyle(block).getPropertyValue('top'))
// لو اتصدمت
if(playerleft==blockleft && blocktop < 450 && blocktop > 310){
  alert(`Game Over \n your score:${score}`);
  block.style.top=-100+"px"
  score=0
    scorelemnt.innerHTML=`score:${score}`
    block.style.animationDuration=`${orihnalspead}s`
}
// لو عديت 100 عده 
if(score>=100){
  alert(`You Win  \n your score:${score}`)
    block.style.top=-100+"px"
  score=0
  scorelemnt.innerHTML=`score:${score}`
  block.style.animationDuration=`${orihnalspead}s`
}
},1)
// ...................end...............