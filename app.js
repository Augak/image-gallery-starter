const input=document.querySelector("#image-input");
const gallery=document.querySelector("#gallery");
const search=document.querySelector("#search");
const clearButton=document.querySelector("#clear-button");
const count=document.querySelector("#count");
const status=document.querySelector("#status");
let items=[];
let nextId=0;
function revoke(item){URL.revokeObjectURL(item.url)}
function render(){
  const query=search.value.trim().toLocaleLowerCase();
  const visible=items.filter(item=>item.name.toLocaleLowerCase().includes(query));
  count.textContent=String(items.length);
  clearButton.disabled=items.length===0;
  search.disabled=items.length===0;
  if(!items.length){gallery.innerHTML='<div class="empty"><strong>Your gallery is empty</strong><p>Select a few images to see them here.</p></div>';return}
  if(!visible.length){gallery.innerHTML='<div class="empty"><strong>No matching images</strong><p>Try another filename.</p></div>';return}
  gallery.replaceChildren();
  for(const item of visible){
    const card=document.createElement("article");card.className="tile";
    const image=document.createElement("img");image.src=item.url;image.alt=item.name;
    const info=document.createElement("div");info.className="tile-info";
    const name=document.createElement("p");name.textContent=item.name;name.title=item.name;
    const remove=document.createElement("button");remove.className="remove";remove.type="button";remove.textContent="Remove";remove.setAttribute("aria-label",`Remove ${item.name}`);
    remove.addEventListener("click",()=>{items=items.filter(x=>x.id!==item.id);revoke(item);status.textContent=`${item.name} removed.`;render()});
    info.append(name,remove);card.append(image,info);gallery.append(card);
  }
}
input.addEventListener("change",()=>{
  const selected=[...input.files].filter(file=>file.type.startsWith("image/"));
  for(const file of selected){items.push({id:++nextId,name:file.name,url:URL.createObjectURL(file)})}
  status.textContent=selected.length?`${selected.length} image(s) added. Files remain in this page session.`:"No supported image files selected.";
  input.value="";render();
});
search.addEventListener("input",render);
clearButton.addEventListener("click",()=>{
  for(const item of items)revoke(item);
  items=[];status.textContent="Gallery cleared.";render();
});
window.addEventListener("pagehide",()=>items.forEach(revoke));
render();
