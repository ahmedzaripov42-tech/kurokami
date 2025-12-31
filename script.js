const manhwaData = {
  "solo-leveling":{
    title:"Solo Leveling",
    cover:"manhwa/solo-leveling/cover.jpg",
    genres:["Fantasy","Action","Drama"],
    desc:"Dungeon va ovchilar haqidagi mashhur manhwa.",
    rating:"9.8",
    views:"2.3M",
    chapters:1,
    theme:"genre-fantasy"
  }
};

function hideAll(){
  document.querySelector(".top5").style.display="none";
  document.querySelector(".manhwa-list").style.display="none";
  manhwaView.style.display="none";
  readerView.style.display="none";
}

function goHome(){
  hideAll();
  document.body.className="";
  document.querySelector(".top5").style.display="flex";
  document.querySelector(".manhwa-list").style.display="grid";
}

function openManhwa(key){
  hideAll();
  const m=manhwaData[key];
  manhwaView.style.display="block";
  document.body.className=m.theme;
  mCover.src=m.cover;
  mTitle.innerText=m.title;
  mDesc.innerText=m.desc;
  mStats.innerText=`⭐ ${m.rating} | 👁 ${m.views}`;
  mGenres.innerHTML=m.genres.map(g=>`<span>${g}</span>`).join("");

  chapterList.innerHTML="";
  for(let i=1;i<=m.chapters;i++){
    const a=document.createElement("a");
    a.href="#";
    a.innerText="Bob "+i;
    a.onclick=()=>openChapter(key,i);
    chapterList.appendChild(a);
  }
}

async function openChapter(key,n){
  hideAll();
  readerView.style.display="block";
  readerTitle.innerText=`${manhwaData[key].title} — Bob ${n}`;
  readerImages.innerHTML="";
  let i=1;
  while(true){
    const src=`manhwa/${key}/chapters/${n}/${i}.jpg`;
    const img=new Image();
    img.src=src;
    await new Promise(r=>img.onload=r, r=>img.onerror=r);
    if(!img.complete || img.naturalWidth===0) break;
    readerImages.appendChild(img);
    i++;
  }
}

function backToManhwa(){
  readerView.style.display="none";
  manhwaView.style.display="block";
}
