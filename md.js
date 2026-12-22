// 簡易 Markdown 轉換（網站與後台共用）
// 支援：# ～ #### 標題、**粗體**、*斜體*、~~刪除線~~、`程式碼`、- / 1. 清單（縮排可巢狀）、
//       - [加強] 名稱：說明（也可用 增強／削弱／調整，會在條目前面顯示標籤）、
//       > 引言、--- 分隔線、[文字](網址)、![說明](圖片網址)、| 表格 |、``` 程式碼區塊
// 所有文字都會先跳脫，連結只接受 https://、http://、#、mailto: 或站內相對路徑
(function(){
  var esc=function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var unesc=function(s){ return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&'); };
  var okUrl=function(u){ u=u.trim(); return /^(https?:\/\/|#|mailto:)/i.test(u) || (!!u && !/^[a-z][a-z0-9+.-]*:/i.test(u)); };

  function inline(t){
    return String(t).split(/(`[^`\n]+`)/).map(function(seg){
      if(/^`[^`\n]+`$/.test(seg)) return '<code>'+esc(seg.slice(1,-1))+'</code>';
      var s=esc(seg);
      s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,function(m,a,u){ return okUrl(unesc(u)) ? '<img src="'+u+'" alt="'+a+'" loading="lazy">' : a; });
      s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(m,a,u){
        var raw=unesc(u); if(!okUrl(raw)) return a;
        return '<a href="'+u+'"'+(/^https?:/i.test(raw)?' target="_blank" rel="noopener noreferrer"':'')+'>'+a+'</a>';
      });
      s=s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/__(.+?)__/g,'<strong>$1</strong>');
      s=s.replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\*)/g,'$1<em>$2</em>');
      s=s.replace(/~~(.+?)~~/g,'<del>$1</del>');
      return s;
    }).join('').replace(/\n/g,'<br>');
  }

  // 清單條目開頭的 [加強]／[增強]／[削弱]／[調整] 顯示成標籤，冒號前的名稱加粗
  var TAG=/^\[(加強|增強|削弱|調整)\]\s*(?:([^：\n]+)(?=：))?/;
  function item(t){
    var m=t.match(TAG); if(!m) return '<li>'+inline(t);
    return '<li class="bal"><span class="baltag'+(m[1]==='削弱'?' dn':m[1]==='調整'?'':' up')+'">'+m[1]+'</span>'+(m[2]?'<b>'+inline(m[2])+'</b>':'')+inline(t.slice(m[0].length));
  }
  var LI=/^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
  function list(items){
    var html='', stack=[];
    items.forEach(function(it){
      var tag=it.ord?'ol':'ul';
      while(stack.length && it.ind<stack[stack.length-1].ind) html+='</li></'+stack.pop().tag+'>';
      if(!stack.length || it.ind>stack[stack.length-1].ind){ stack.push({ind:it.ind,tag:tag}); html+='<'+tag+'>'; }
      else html+='</li>';
      html+=item(it.text);
    });
    while(stack.length) html+='</li></'+stack.pop().tag+'>';
    return html;
  }
  var cells=function(s){ return s.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(function(c){ return c.trim(); }); };
  var isBlock=function(l){ return /^(#{1,4})\s/.test(l) || /^>/.test(l) || LI.test(l) || /^```/.test(l) || /^(-{3,}|\*{3,}|_{3,})\s*$/.test(l.trim()); };

  function render(src){
    var L=String(src==null?'':src).replace(/\r\n?/g,'\n').split('\n'), out=[], i=0, m;
    while(i<L.length){
      var l=L[i];
      if(!l.trim()){ i++; continue; }
      if(/^```/.test(l)){
        var code=[]; i++;
        while(i<L.length && !/^```/.test(L[i])) code.push(L[i++]);
        i++; out.push('<pre><code>'+esc(code.join('\n'))+'</code></pre>'); continue;
      }
      if((m=l.match(/^(#{1,4})\s+(.*)$/))){ var n=m[1].length+1; out.push('<h'+n+'>'+inline(m[2].replace(/\s+#+\s*$/,''))+'</h'+n+'>'); i++; continue; }
      if(/^(-{3,}|\*{3,}|_{3,})\s*$/.test(l.trim())){ out.push('<hr>'); i++; continue; }
      if(/^>/.test(l)){
        var q=[]; while(i<L.length && /^>/.test(L[i])) q.push(L[i++].replace(/^>\s?/,''));
        out.push('<blockquote>'+render(q.join('\n'))+'</blockquote>'); continue;
      }
      if(/^\s*\|.*\|\s*$/.test(l) && i+1<L.length && /^\s*\|?\s*:?-{2,}/.test(L[i+1])){
        var head=cells(l), rows=[]; i+=2;
        while(i<L.length && /^\s*\|/.test(L[i])) rows.push(cells(L[i++]));
        out.push('<div class="md-tw"><table><thead><tr>'+head.map(function(c){ return '<th>'+inline(c)+'</th>'; }).join('')+'</tr></thead><tbody>'+
          rows.map(function(r){ return '<tr>'+head.map(function(_,k){ return '<td>'+inline(r[k]||'')+'</td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>');
        continue;
      }
      if(LI.test(l)){
        var items=[];
        while(i<L.length){
          var x=L[i], lm=x.match(LI);
          if(lm){ items.push({ind:lm[1].replace(/\t/g,'  ').length, ord:/\d/.test(lm[2]), text:lm[3]}); i++; continue; }
          if(x.trim() && /^\s+/.test(x) && items.length){ items[items.length-1].text+='\n'+x.trim(); i++; continue; }
          if(!x.trim()){ var j=i; while(j<L.length && !L[j].trim()) j++; if(j<L.length && LI.test(L[j])){ i=j; continue; } }
          break;
        }
        out.push(list(items)); continue;
      }
      var p=[]; while(i<L.length && L[i].trim() && !(p.length && isBlock(L[i]))) p.push(L[i++]);
      out.push('<p>'+inline(p.join('\n'))+'</p>');
    }
    return out.join('\n');
  }
  // 依段落標題（## ，不足兩個時用 # ）切成一段一段：[{title, sub, html}]
  // 標題寫在引言區塊（> ## 標題）時，同一區塊的其他文字當作副標
  function sections(src){
    var t=document.createElement('template'); t.innerHTML=render(src);
    var root=t.content, hs=[].slice.call(root.querySelectorAll('h3'));
    if(hs.length<2) hs=[].slice.call(root.querySelectorAll('h2'));
    var top=function(n){ while(n.parentNode!==root) n=n.parentNode; return n; };
    var tops=hs.map(top);
    return hs.map(function(h,i){
      var sub='', html='', n;
      if(tops[i]!==h){ var q=tops[i].cloneNode(true); q.querySelectorAll('h2,h3').forEach(function(x){ x.remove(); }); sub=q.textContent.trim(); }
      for(n=tops[i].nextSibling; n && tops.indexOf(n)<0 && n.nodeName!=='H2'; n=n.nextSibling) html+=n.outerHTML||'';
      return {title:h.textContent.replace(/[☆★]/g,'').trim(), sub:sub, html:html};
    });
  }

  window.MD={render:render, sections:sections};
})();
