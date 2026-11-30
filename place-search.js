(()=>{const places=[
["หัวหิน","หาดหัวหิน","ชายหาด","ชายหาดยอดนิยมสำหรับเดินเล่น พักผ่อน และชมบรรยากาศทะเล","ทะเล ชายหาด พักผ่อน"],
["หัวหิน","สถานีรถไฟหัวหิน","แลนด์มาร์ก","สถานีรถไฟเก่าแก่ที่มีสถาปัตยกรรมโดดเด่นและเป็นจุดถ่ายภาพยอดนิยม","รถไฟ ประวัติศาสตร์ ถ่ายรูป"],
["หัวหิน","เขาตะเกียบ","ธรรมชาติและวิว","จุดชมวิวชายฝั่งและบรรยากาศทะเลทางตอนใต้ของหัวหิน","ทะเล จุดชมวิว วัด"],
["หัวหิน","อุทยานราชภักดิ์","ประวัติศาสตร์","อุทยานที่จัดสร้างขึ้นเพื่อเทิดพระเกียรติพระมหากษัตริย์ไทย","ประวัติศาสตร์ อนุสาวรีย์"],
["ปราณบุรี","วนอุทยานปราณบุรี","ธรรมชาติ","เส้นทางศึกษาธรรมชาติป่าชายเลนและสะพานไม้ท่ามกลางระบบนิเวศชายฝั่ง","ป่าชายเลน เดินชมธรรมชาติ"],
["ปราณบุรี","ปากน้ำปราณ","ชุมชนริมทะเล","พื้นที่ชุมชนชายฝั่ง บรรยากาศเรียบง่ายและมีจุดชมวิวทะเล","ทะเล ชุมชน ประมง"],
["ปราณบุรี","หาดเขากะโหลก","ชายหาด","ชายหาดที่มีภูเขาหินรูปร่างโดดเด่นเป็นฉากหลัง","ทะเล หาด จุดถ่ายรูป"],
["ปราณบุรี","เขื่อนปราณบุรี","ธรรมชาติ","แหล่งน้ำขนาดใหญ่ท่ามกลางภูมิทัศน์ภูเขา เหมาะกับการชมวิว","เขื่อน อ่างเก็บน้ำ วิว"],
["สามร้อยยอด","ถ้ำพระยานคร","ถ้ำและธรรมชาติ","ถ้ำหินปูนที่มีพลับพลาพระที่นั่งคูหาคฤหาสน์เป็นจุดเด่น","ถ้ำ เดินป่า ธรรมชาติ"],
["สามร้อยยอด","หาดแหลมศาลา","ชายหาด","ชายหาดในเขตอุทยานแห่งชาติ เป็นจุดเริ่มต้นเส้นทางไปถ้ำพระยานคร","ทะเล ชายหาด อุทยาน"],
["สามร้อยยอด","จุดชมวิวเขาแดง","จุดชมวิว","จุดชมทิวทัศน์ภูเขาหินปูนและพื้นที่ชุ่มน้ำของสามร้อยยอด","วิว ภูเขา ธรรมชาติ"],
["สามร้อยยอด","บึงบัวสามร้อยยอด","พื้นที่ชุ่มน้ำ","พื้นที่ชุ่มน้ำและเส้นทางศึกษาธรรมชาติที่มีทิวทัศน์ภูเขาเป็นฉากหลัง","บึงบัว นก ธรรมชาติ"],
["กุยบุรี","อุทยานแห่งชาติกุยบุรี","อุทยานแห่งชาติ","พื้นที่อนุรักษ์ธรรมชาติที่มีชื่อเสียงด้านผืนป่าและสัตว์ป่า ควรปฏิบัติตามคำแนะนำเจ้าหน้าที่","ป่า สัตว์ป่า ธรรมชาติ"],
["กุยบุรี","วัดกุยบุรี","วัดและวัฒนธรรม","วัดสำคัญในชุมชนกุยบุรี เหมาะสำหรับแวะชมสถาปัตยกรรมและเรียนรู้ท้องถิ่น","วัด วัฒนธรรม"],
["กุยบุรี","คลองเขาแดง","ธรรมชาติ","เส้นทางลำน้ำที่โอบล้อมด้วยภูเขาหินปูนและทิวทัศน์ธรรมชาติ","ล่องคลอง ภูเขา วิว"],
["เมืองประจวบคีรีขันธ์","อ่าวมะนาว","ชายหาด","ชายหาดบรรยากาศสงบในพื้นที่กองบิน 5 มีจุดพักผ่อนริมทะเล","ทะเล ชายหาด พักผ่อน"],
["เมืองประจวบคีรีขันธ์","เขาช่องกระจก","จุดชมวิว","จุดชมวิวเมืองและอ่าวประจวบจากมุมสูง มีบันไดขึ้นสู่ยอดเขา","วิว ภูเขา ถ่ายรูป"],
["เมืองประจวบคีรีขันธ์","สะพานสราญวิถี","แลนด์มาร์ก","สะพานริมอ่าวประจวบ เหมาะกับการเดินเล่นและชมบรรยากาศชายทะเล","สะพาน ทะเล เดินเล่น"],
["เมืองประจวบคีรีขันธ์","อุทยานวิทยาศาสตร์พระจอมเกล้า ณ หว้ากอ","เรียนรู้และวิทยาศาสตร์","แหล่งเรียนรู้ด้านวิทยาศาสตร์ ดาราศาสตร์ และธรรมชาติ","พิพิธภัณฑ์ วิทยาศาสตร์ ครอบครัว"],
["ทับสะแก","อุทยานแห่งชาติน้ำตกห้วยยาง","น้ำตกและอุทยาน","พื้นที่ป่าและน้ำตกในเขตอุทยานแห่งชาติ ตรวจสอบสภาพเส้นทางและประกาศก่อนเข้าชม","น้ำตก ป่า ธรรมชาติ"],
["ทับสะแก","หาดแหลมกุ่ม","ชายหาด","ชายหาดริมชุมชนที่เหมาะกับการพักผ่อนและชมวิวทะเล","ทะเล ชายหาด"],
["ทับสะแก","วัดอ่างสุวรรณ","วัดและวัฒนธรรม","วัดท้องถิ่นที่เป็นที่รู้จักจากอุโบสถไม้ตาล","วัด อุโบสถไม้ตาล วัฒนธรรม"],
["บางสะพาน","หาดบ้านกรูด","ชายหาด","ชายหาดทอดยาว บรรยากาศเหมาะกับการพักผ่อนริมทะเล","ทะเล ชายหาด พักผ่อน"],
["บางสะพาน","พระมหาธาตุเจดีย์ภักดีประกาศ","วัดและวัฒนธรรม","พระมหาธาตุเจดีย์บนเขาธงชัย มองเห็นทิวทัศน์ชายฝั่งบ้านกรูด","วัด เจดีย์ จุดชมวิว"],
["บางสะพาน","อ่าวบ่อทองหลาง","อ่าวและชายหาด","อ่าวขนาดเล็กที่มีแนวชายหาดโค้งและบรรยากาศพักผ่อน","อ่าว ทะเล ชายหาด"],
["บางสะพานน้อย","เกาะทะลุ","เกาะและทะเล","เกาะท่องเที่ยวทางทะเลที่มีจุดเด่นเป็นช่องทะลุของแนวหิน","เกาะ ทะเล ดำน้ำ"],
["บางสะพานน้อย","หาดบางเบิด","ชายหาด","ชายหาดทางตอนใต้ของจังหวัดที่มีบรรยากาศเงียบสงบ","ทะเล ชายหาด พักผ่อน"],
["บางสะพานน้อย","หาดทรายทอง","ชายหาด","ชายหาดในพื้นที่บางสะพานน้อย เหมาะกับการแวะชมวิวชายฝั่ง","ทะเล ชายหาด"]
].map(([district,name,type,desc,keywords])=>({district,name,type,desc,keywords}));
const districts=["หัวหิน","ปราณบุรี","สามร้อยยอด","กุยบุรี","เมืองประจวบคีรีขันธ์","ทับสะแก","บางสะพาน","บางสะพานน้อย"];
const $=id=>document.getElementById(id),input=$("placeFilter"),select=$("districtFilter"),list=$("placeResults"),count=$("resultCount"),empty=$("noResults"),map=$("placeMap"),quick=$("quickDistricts");
if(!input||!select||!list)return;
districts.forEach(d=>{let o=document.createElement("option");o.value=d;o.textContent="อำเภอ"+d;select.append(o);let b=document.createElement("button");b.type="button";b.className="district-chip";b.textContent=d;b.onclick=()=>{select.value=d;render()};quick.append(b)});
let all=document.createElement("button");all.type="button";all.className="district-chip active";all.textContent="ทั้งหมด";all.onclick=()=>{select.value="";render()};quick.prepend(all);
function render(){let q=input.value.trim().toLocaleLowerCase("th"),d=select.value;let found=places.filter(p=>(!d||p.district===d)&&(!q||[p.name,p.district,p.type,p.desc,p.keywords].join(" ").toLocaleLowerCase("th").includes(q)));list.innerHTML="";
found.forEach((p,i)=>{let card=document.createElement("article");card.className="destination-card";let num=document.createElement("div");num.className="destination-number";num.textContent=String(i+1).padStart(2,"0");let content=document.createElement("div");content.className="destination-content";let meta=document.createElement("div");meta.className="card-meta";let tag=document.createElement("span");tag.className="place-tag";tag.textContent="อำเภอ"+p.district;let type=document.createElement("span");type.className="place-type";type.textContent=p.type;meta.append(tag,type);let h=document.createElement("h3");h.textContent=p.name;let desc=document.createElement("p");desc.textContent=p.desc;let actions=document.createElement("div");actions.className="destination-actions";let kw=document.createElement("span");kw.className="place-keywords";kw.textContent=p.keywords;let btn=document.createElement("button");btn.type="button";btn.className="btn-outline-map";btn.textContent="ดูแผนที่ ↗";btn.onclick=()=>{map.src="https://www.google.com/maps?q="+encodeURIComponent(p.name+" "+p.district+" ประจวบคีรีขันธ์")+"&output=embed";document.querySelectorAll(".destination-card").forEach(c=>c.classList.remove("selected"));card.classList.add("selected");if(innerWidth<900)map.scrollIntoView({behavior:"smooth",block:"start"})};actions.append(kw,btn);content.append(meta,h,desc,actions);card.append(num,content);list.append(card)});
count.textContent=`พบ ${found.length} จาก ${places.length} สถานที่`;empty.hidden=found.length!==0;quick.querySelectorAll(".district-chip").forEach(b=>b.classList.toggle("active",(b.textContent==="ทั้งหมด"&&!d)||b.textContent===d))}
input.addEventListener("input",render);select.addEventListener("change",render);$("clearFilters").onclick=()=>{input.value="";select.value="";render();input.focus()};
let params=new URLSearchParams(location.search);if(params.get("q"))input.value=params.get("q");if(districts.includes(params.get("district")))select.value=params.get("district");render();
})();