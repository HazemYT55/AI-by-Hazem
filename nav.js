(function(){var p=location.pathname.split("/").pop()||"index.html";
var L=[["index.html","Home"],["studio.html","Studio"],["docs.html","Docs"],["examples.html","Examples"],["prompts.html","Prompts"],["encoder.html","Encoder"],["download.html","Download"],["about.html","About"]];
var h='<b>AI by <span>Hazem</span></b>';
L.forEach(function(x){h+='<a href="'+x[0]+'"'+(p==x[0]?' class="on"':'')+'>'+x[1]+'</a>'});
var n=document.createElement("nav");n.innerHTML=h;document.body.insertBefore(n,document.body.firstChild)})();
