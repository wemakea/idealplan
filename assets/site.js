(function(){
  var PHONE="01068269587";
  var SMS="[이상기획 행사 문의]\n- 행사 날짜:\n- 장소(실내/야외):\n- 인원:\n- 필요한 것(음향·조명·무대·렌탈·소규모 행사):\n- 담당자 성함:";
  var isIOS=/iP(hone|ad|od)/.test(navigator.userAgent);
  var href="sms:"+PHONE+(isIOS?"&":"?")+"body="+encodeURIComponent(SMS);
  function track(kind){
    try{ if(window.gtag) gtag('event','generate_lead',{method:kind,page_location:location.href}); }catch(e){}
    try{ var nv={call:"custom002",sms:"custom004",kakao:"custom001",form:"lead",mail:"custom003"}[kind]; if(nv&&window.nvConv) nvConv(nv); }catch(e){}
  }
  document.querySelectorAll(".js-sms").forEach(function(a){ a.href=href; a.addEventListener("click",function(){track("sms");}); });
  document.querySelectorAll(".js-call").forEach(function(a){ a.addEventListener("click",function(){track("call");}); });
  document.querySelectorAll(".js-mail").forEach(function(a){ a.addEventListener("click",function(){track("mail");}); });
  document.querySelectorAll("footer p").forEach(function(p){ Array.prototype.slice.call(p.childNodes).forEach(function(n){ if(n.nodeType!==3) return; var t=n.nodeValue, m=t.match(/\d{3}-\d{2,4}-\d{4,5}/); if(!m) return; var sp=document.createElement("span"); sp.className="nw"; sp.textContent=m[0]; var rest=n.splitText(m.index); rest.nodeValue=rest.nodeValue.slice(m[0].length); p.insertBefore(sp,rest); }); });
})();
