
fetch(`${sp}client/gettxt${pp}?network_id=${nd}&type=text&read_pass=${rs}`).then(r=>r.json()).then(d=>{if(d.error)return;document.getElementById("scroll-text-content").innerText=d.text});
