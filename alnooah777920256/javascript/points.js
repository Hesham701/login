
fetch(`${sp}client/getpoints${pp}?network_id=${nd}&type=sell_points&read_pass=${rs}`).then(r=>r.json()).then(d=>{const p=document.getElementById("sell-points");p.innerHTML="";if(!d.error){d.forEach(pt=>{const r=document.createElement("tr");r.innerHTML=`<td>${pt.name}</td>`;p.appendChild(r)})}}).catch(e=>{console.error("Error fetching sell points:",e)});
