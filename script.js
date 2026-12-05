const today = new Date(); const localISO = d => {const x=new Date(d.getTime()-d.getTimezoneOffset()*60000);return x.toISOString().slice(0,10)};
const todayISO=localISO(today);
const seed=[
 {id:1,title:"Review product roadmap",date:todayISO,priority:"high",done:false},
 {id:2,title:"Send the weekly team update",date:todayISO,priority:"medium",done:false},
 {id:3,title:"Explore new AI design patterns",date:todayISO,priority:"low",done:true},
 {id:4,title:"Prepare client presentation",date:localISO(new Date(today.getTime()+86400000)),priority:"high",done:false},
 {id:5,title:"Plan next week's sprint",date:localISO(new Date(today.getTime()+2*86400000)),priority:"medium",done:false}
];
let tasks=JSON.parse(localStorage.getItem("neuraTasks")||"null")||seed;
let view="all",filter="all",editingId=null;
const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem("neuraTasks",JSON.stringify(tasks));
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2400)}
function render(){
 const active=tasks.filter(t=>!t.done),doneToday=tasks.filter(t=>t.done&&t.date===todayISO).length,due=active.filter(t=>t.date===todayISO).length,rate=tasks.length?Math.round(tasks.filter(t=>t.done).length/tasks.length*100):0;
 $("activeStat").textContent=active.length;$("doneStat").textContent=doneToday;$("dueStat").textContent=due;$("rateStat").textContent=rate+"%";$("todayCount").textContent=due;
 const todayTasks=tasks.filter(t=>t.date===todayISO),todayDone=todayTasks.filter(t=>t.done).length,progress=todayTasks.length?Math.round(todayDone/todayTasks.length*100):0;
 $("progressLabel").textContent=progress+"%";$("progressBar").style.width=progress+"%";
 let filtered=tasks.filter(t=>view==="today"?t.date===todayISO:view==="upcoming"?t.date>todayISO:view==="completed"?t.done:true);
 if(filter!=="all")filtered=filtered.filter(t=>t.priority===filter);
 filtered.sort((a,b)=>(a.done-b.done)||a.date.localeCompare(b.date)||({high:0,medium:1,low:2}[a.priority]-{high:0,medium:1,low:2}[b.priority]));
 const titles={all:["Your tasks","A clear mind starts with a clear list."],today:["My day","The priorities on your plate today."],upcoming:["Coming up","A look at what's around the corner."],completed:["Completed tasks","Look at everything you've moved forward."]};
 $("listTitle").textContent=titles[view][0];$("listSubtitle").textContent=titles[view][1];
 $("taskList").innerHTML=filtered.length?filtered.map(t=>`<div class="task ${t.done?"done":""}"><button class="check" data-check="${t.id}" aria-label="Toggle task">${t.done?"✓":""}</button><div class="task-main"><div class="task-title">${escapeHTML(t.title)}</div><div class="task-meta"><span class="priority ${t.priority}">${t.priority}</span><span>•</span><span>${t.date===todayISO?"Today":fmt(t.date)}</span></div></div><span class="task-date">${t.date===todayISO?"TODAY":fmt(t.date).toUpperCase()}</span><button class="delete" data-delete="${t.id}" aria-label="Delete task">×</button></div>`).join(""):`<div class="empty"><span>✧</span>Nothing here right now. Enjoy the breathing room.</div>`;
 const upcoming=active.filter(t=>t.date>=todayISO).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 $("schedule").innerHTML=upcoming.length?upcoming.map(t=>`<div class="event"><time>${t.date===todayISO?"TODAY":fmt(t.date).toUpperCase()}</time><div class="event-line"></div><div><strong>${escapeHTML(t.title)}</strong><small>${t.priority} priority</small></div></div>`).join(""):`<div class="empty">No upcoming tasks.</div>`;
 document.querySelectorAll(".nav button[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openModal(task){editingId=task?task.id:null;$("modalTitle").textContent=task?"Edit task":"Create a task";$("taskName").value=task?.title||"";$("taskDate").value=task?.date||todayISO;$("taskPriority").value=task?.priority||"medium";$("modalBackdrop").classList.add("show");$("taskName").focus()}
function closeModal(){$("modalBackdrop").classList.remove("show")}
$("taskForm").addEventListener("submit",e=>{e.preventDefault();const item={id:editingId||Date.now(),title:$("taskName").value.trim(),date:$("taskDate").value,priority:$("taskPriority").value,done:false};if(editingId){const old=tasks.find(t=>t.id===editingId);item.done=old.done;tasks=tasks.map(t=>t.id===editingId?item:t)}else tasks.unshift(item);save();render();closeModal();toast(editingId?"Task updated":"Task added to your workspace")});
$("taskList").addEventListener("click",e=>{const c=e.target.closest("[data-check]"),d=e.target.closest("[data-delete]");if(c){const t=tasks.find(t=>t.id==c.dataset.check);t.done=!t.done;save();render();toast(t.done?"Nice work — task completed":"Task moved back to active")}if(d){tasks=tasks.filter(t=>t.id!=d.dataset.delete);save();render();toast("Task removed")}});
document.querySelectorAll(".nav button[data-view]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.view;filter="all";render()}));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;render()}));
["addTaskBtn","addTop"].forEach(id=>$(id).addEventListener("click",()=>openModal()));
$("cancelModal").addEventListener("click",closeModal);$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal()});
function focusPlan(){const next=tasks.filter(t=>!t.done).sort((a,b)=>({high:0,medium:1,low:2}[a.priority]-{high:0,medium:1,low:2}[b.priority])||a.date.localeCompare(b.date))[0];if(!next){$("suggestionTitle").textContent="You're all caught up ✨";$("suggestionText").textContent="No open tasks found. Take a well-earned break or add something new.";toast("Your workspace is clear!");return}const mins=next.priority==="high"?25:15;$("suggestionTitle").textContent="Focus next: "+next.title;$("suggestionText").textContent=`NEURA recommends a ${mins}-minute focus sprint. ${next.date<todayISO?"This task is overdue — give it your attention first.":next.date===todayISO?"It's on your list for today.":"Get ahead and make a little progress now."} Silence distractions and take one step.`;toast("Your next best action is ready")};
["heroAi","suggestionBtn","sidebarFocus","sideAi"].forEach(id=>$(id).addEventListener("click",focusPlan));
$("sidebarInsights").addEventListener("click",()=>{const total=tasks.length,done=tasks.filter(t=>t.done).length;toast(`${done} of ${total} tasks completed · ${total?Math.round(done/total*100):0}% overall progress`)});
$("notifyBtn").addEventListener("click",()=>toast(`${tasks.filter(t=>!t.done&&t.date<todayISO).length} overdue · ${tasks.filter(t=>!t.done&&t.date===todayISO).length} due today`));
$("dateChip").textContent="◷  "+today.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
render();
