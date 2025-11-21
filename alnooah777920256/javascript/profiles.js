
fetch(`${sp}client/getprofiles${pp}?network_id=${nd}&type=prices&read_pass=${rs}`).then(r=>r.json()).then(d=>{const p=document.getElementById("profiles");p.innerHTML="";if(!d.error){d.forEach(f=>{const r=document.createElement("tr");r.innerHTML=`<td>${f.price}</td><td>${f.time}</td><td>${f.transfer}</td><td>${f.validity}</td>`;p.appendChild(r)})}}).catch(e=>{});
