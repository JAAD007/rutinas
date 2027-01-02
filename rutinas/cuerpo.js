// Mapa del cuerpo, dibujo propio. Cada figura es media silueta que se refleja; x = distancia al centro.
const CUERPO=(()=>{
const SIL="M0,2C14,2 20,12 19,26C18,38 13,46 10,51L11,62C18,68 32,70 42,73C54,76 60,86 61,98C62,112 67,124 70,140C75,152 81,170 84,196C85,202 89,208 89,218C88,229 83,235 79,233C75,229 74,216 74,204C70,190 62,172 57,155C51,142 48,128 46,117C44,130 40,142 37,154C35,166 37,178 40,190C44,206 45,224 43,246C42,264 38,282 36,298C39,316 38,334 33,352C29,370 27,384 27,396C29,404 33,410 32,415L12,415C11,406 13,398 13,390C11,372 9,352 10,334C11,322 12,312 11,300C9,280 5,250 2,222L0,220Z";
const F=[["Cuello","M2,53L9,53L10,62L16,67L3,72Z"],["Trapecio","M12,62C18,67 28,70 39,73L24,75L14,71Z"],
["Hombro frontal","M35,77C43,74 50,78 50,85C50,95 47,104 44,111C41,100 37,90 33,82Z"],["Hombro lateral","M52,79C58,83 61,94 60,107C58,113 53,115 48,113C51,104 54,91 52,79Z"],
["Pecho","M2,79C12,74 24,74 31,81C36,91 41,101 42,109C36,119 20,123 2,118Z"],["Serrato","M42,114L45,119C44,128 41,136 37,143L29,135C33,130 38,122 42,114Z"],
["Bíceps","M47,116C52,118 57,117 61,113C64,123 67,133 68,144C65,151 61,153 58,151C53,141 49,129 47,116Z"],["Antebrazo","M59,156C63,156 68,153 71,148C76,160 81,178 83,198L75,201C71,187 64,171 59,156Z"],
["Recto abdominal","M1,122C9,124 17,123 22,121C22,142 21,162 19,184C14,200 8,211 1,217Z"],["Oblicuos","M24,122L27,136L36,146C33,158 34,170 37,183L21,195C24,170 25,146 24,122Z"],
["Flexores de cadera","M38,187L40,197C33,204 22,212 9,221C13,212 18,204 21,199Z"],["Aductores","M4,225C12,222 18,217 22,214C23,233 20,253 14,272C10,256 7,241 4,225Z"],
["Cuádriceps","M25,212C31,207 37,203 41,201C44,217 44,241 41,263C39,277 36,288 34,296C28,301 19,299 15,293C16,275 24,250 25,212Z"],
["Tibial anterior","M15,312C21,309 29,309 34,313C36,332 31,352 26,378L18,378C14,354 12,332 15,312Z"]];
const E=[["Cuello","M1,49L9,50L10,59L1,62Z"],["Trapecio","M1,64L11,62C18,68 30,71 40,74C34,81 22,85 15,93C10,105 6,120 1,133Z"],
["Hombro posterior","M36,79C44,75 50,79 51,86C50,96 46,104 42,109C37,101 31,94 27,87Z"],["Hombro lateral","M53,80C59,84 61,94 60,107C57,113 51,114 45,111C51,102 55,91 53,80Z"],
["Manguito rotador","M24,89C30,95 36,103 40,110C33,113 25,113 18,109C16,103 18,95 24,89Z"],["Espalda media (grosor)","M14,100L16,110C19,114 24,115 28,116C22,125 13,134 4,140L2,137C7,126 11,113 14,100Z"],
["Espalda (dorsal ancho)","M31,116C36,116 41,115 45,113C45,127 42,141 37,153C29,161 19,167 11,172C9,162 7,152 6,143C16,137 25,128 31,116Z"],["Erectores espinales","M1,141L4,143C6,156 8,167 10,175L23,168C21,179 14,189 1,195Z"],
["Oblicuos","M25,167C31,163 35,158 37,156C35,167 36,176 39,187L25,184C23,179 24,173 25,167Z"],["Glúteo medio / abductores","M18,187C26,185 34,187 40,191C42,197 43,204 43,211C35,202 26,197 13,194Z"],
["Glúteo mayor","M1,198C12,196 25,200 34,206C41,213 44,223 42,233C34,243 14,245 4,239C2,227 1,211 1,198Z"],["Tríceps","M46,115C52,117 57,116 61,113C65,125 68,137 69,146C66,153 61,155 58,153C52,141 48,129 46,115Z"],
["Antebrazo","M59,157C63,157 68,154 71,149C76,161 81,178 83,198L75,201C71,187 64,172 59,157Z"],["Isquiosurales","M5,244C16,249 32,247 42,239C43,257 40,277 36,296C29,301 20,301 13,297C11,279 7,261 5,244Z"],
["Pantorrillas","M12,304C20,309 29,309 36,304C39,322 38,338 33,354C28,363 18,363 13,354C9,338 10,320 12,304Z"]];
const lin="M0,122V214M2,141H21M2,160H21M2,180H19";
const fig=(M,x,n,sel,acc,extra)=>{const mitad=`<path class="sil" d="${SIL}"/>`+M.map(([m,d])=>`<path class="mus${[].concat(sel).includes(m)?" sel":""}" data-a="${acc}" data-v="${m}" d="${d}"><title>${m}</title></path>`).join("");
 return`<g transform="translate(${x} 4)"><g>${mitad}</g><g transform="scale(-1 1)">${mitad}</g>${extra?`<path class="lin" d="${extra}"/><path class="lin" transform="scale(-1 1)" d="${extra}"/>`:""}<text x="0" y="440" text-anchor="middle">${n}</text></g>`};
// Miniaturas: el mismo cuerpo, acercado a la zona y con el músculo marcado. La silueta se dibuja una vez y cada miniatura la reutiliza
const base=()=>`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${[["cuF",F],["cuE",E]].map(([id,M])=>{const h=`<path class="ms" d="${SIL}"/><path class="mm" d="${M.map(x=>x[1]).join("")}"/>`;return`<g id="${id}"><g>${h}</g><g transform="scale(-1 1)">${h}</g></g>`}).join("")}</defs></svg>`;
const ATRAS=["Trapecio","Espalda media (grosor)","Espalda (dorsal ancho)"],LADO=["Bíceps","Tríceps","Antebrazo","Hombro lateral","Serrato"],
 caja=d=>{const n=d.match(/-?[\d.]+/g).map(Number),X=n.filter((_,i)=>!(i%2)),Y=n.filter((_,i)=>i%2);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
const mini=L=>{L=[].concat(L);const atras=ATRAS.includes(L[0])||!F.some(x=>x[0]===L[0]),M=(atras?E:F).filter(x=>L.includes(x[0]));if(!M.length)return"";
 const B=M.map(x=>caja(x[1])),a=Math.min(...B.map(b=>b[0])),b=Math.min(...B.map(b=>b[1])),p=Math.max(...B.map(b=>b[2])),q=Math.max(...B.map(b=>b[3])),uno=L.length===1&&LADO.includes(L[0]),s=Math.round(Math.max(uno?96:112,Math.max(uno?p-a:2*p,q-b)*1.2)),x=Math.round((uno?(a+p)/2-8:0)-s/2),y=Math.round((b+q)/2-s/2),d=M.map(x=>x[1]).join("");
 return`<svg class="mcu" viewBox="${x} ${y} ${s} ${s}" aria-hidden="true"><use href="#${atras?"cuE":"cuF"}"/><path class="mk" d="${d}"/><path class="mk" transform="scale(-1 1)" d="${d}"/></svg>`};
return{base,mini,musculos:[...new Set([...F,...E].map(x=>x[0]))],svg:(sel,acc)=>`<svg class="cuerpo" viewBox="0 0 400 452" role="group" aria-label="Elige un músculo en el cuerpo">${fig(F,100,"Frente",sel,acc,lin)}${fig(E,300,"Espalda",sel,acc)}</svg>`}})();
