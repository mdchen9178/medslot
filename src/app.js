const SLOTS=['09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00'];
let state=JSON.parse(localStorage.getItem('medslot')||'null')||{today:new Date().toISOString().slice(0,10),doctors:[{id:'d1',name:'Dr. Asha Rao'},{id:'d2',name:'Dr. Ben Lee'},{id:'d3',name:'Dr. Chen Wei'}],rooms:[{id:'r1',capacity:2},{id:'r2',capacity:1}],bookings:[]};
state.today=new Date().toISOString().slice(0,10);
const $=id=>document.getElementById(id);
$('doctor').innerHTML=state.doctors.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');
$('room').innerHTML=state.rooms.map(r=>`<option value="${r.id}">Room ${r.id.slice(1)} (capacity ${r.capacity})</option>`).join('');
$('slot').innerHTML=SLOTS.map(s=>`<option>${s}</option>`).join('');
$('date').value=state.today;$('date').min=state.today;
function render(){localStorage.setItem('medslot',JSON.stringify(state));
$('queue').innerHTML=state.bookings.length?state.bookings.map(b=>`<li><b>${b.date} ${b.slot}</b> — ${b.patient} · ${state.doctors.find(d=>d.id===b.doctorId).name} · Room ${b.roomId.slice(1)} <button data-id="${b.id}">Cancel</button></li>`).join(''):'<li>No appointments yet.</li>';
document.querySelectorAll('#queue button').forEach(btn=>btn.onclick=()=>{state=window.MedSlot.cancelAppointment(state,btn.dataset.id).state;render();});}
$('form').onsubmit=e=>{e.preventDefault();const r=window.MedSlot.bookAppointment(state,{id:'b'+Date.now(),patient:$('patient').value.trim(),doctorId:$('doctor').value,roomId:$('room').value,date:$('date').value,slot:$('slot').value});
$('msg').textContent=r.ok?'Booked ✓':('⚠ '+r.error);if(r.ok){state=r.state;$('patient').value='';render();}};
render();
