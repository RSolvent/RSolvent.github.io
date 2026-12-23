const paths = {
 book:'M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
 formula:'M17 5c-2-3-6-2-7 2L7 17c-.6 3-3 5-5 3M5 10h10m0 4 6 6m0-6-6 6',
 image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6 M16 7a1 1 0 1 0 .01 0',
 folder:'M3 5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10h18',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
 mark:'M6 5q0-2 2-2h8q2 0 2 2v16l-6-4-6 4z',
 menu:'M3 5h18M3 12h18M3 19h18',down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',arrow:'M4 12h16m-6-6 6 6-6 6',
 close:'M6 6l12 12M6 18 18 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',
 chart:'M4 20v-5m6 5V9m6 11V5m5 15V3',list:'M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6',
 fold:'M3 8h18M3 16h18M9 3l3 3 3-3m-6 18 3-3 3 3',
 clock:'M21.2 12a9.2 9.2 0 1 1-18.4 0 9.2 9.2 0 1 1 18.4 0ZM12 6.5v6l4 2.5',
 pen:'m14 6 4 4M3 21l4.7-1 13-13a1.6 1.6 0 0 0 0-2.2l-1.5-1.5a1.6 1.6 0 0 0-2.2 0l-13 13zM13 21h8',
 quiz:'M9 5H6q-2 0-2 2v13q0 1 2 1h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8.5 14l2.4 2.4 4.8-5',
 link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
 check:'m4 12 5 5L20 6',done:'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM8 12l3 3 5-6',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.5',
 file:'M5 3h9l5 5v13H5zM14 3v5h5M9 12h6M9 16h5',
 external:'M13 4h7v7m0-7L10 14M9 5H4v15h15v-5',
 offline:'M5 4h14q2 0 2 2v10H3V6q0-2 2-2ZM2 20h20m-14-10 3 3 5-5',
 bulb:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zm1 3h4',
 warn:'M10 4 2 18q-1 2 1 2h18q2 0 1-2L14 4q-2-3-4 0ZM12 9v4m0 3v.2',
 refresh:'M4 11a8 8 0 1 1 1 5M4 5v6h6',fit:'M9 3H3v6m12-6h6v6M9 21H3v-6m12 6h6v-6',
 rotate:'M4 9a8.5 8.5 0 1 1 .8 8M4 3v6h6',back:'M20 12H4m6 6-6-6 6-6',
 layers:'m12 3-10 5 10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
};
function icon(key,size=18){return '<svg aria-hidden="true" class="ico" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'}
function gradient(id,colors,vertical=false){
 return '<linearGradient id="'+id+'" '+(vertical?'x2="0" y2="1"':'')+'>'+colors.split(' ').map((c,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>';
}
const sketchDefs = `<defs>
 ${gradient('steel','87bab2 d4eeea ffffff bee1dc 78b2ac 508f88')}
 ${gradient('metal','488c86 8dc2b9 c2e0db 83bcb6 4b918a 25655e')}
 ${gradient('aqua','b3f3e5 58d5c2 19a99d',true)}
 ${gradient('blue','bfe1ff 83c2f4 3d91cc',true)}
 ${gradient('heat','ffda80 f59739 f27930',true)}
 <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path stroke="#548a84" stroke-width=".7" d="M0 5 5 0"/></pattern>
 <marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="#0c756d"/></marker>
 <marker id="hot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="#eb8335"/></marker>
 </defs>`;
const piston = `
 <g stroke="#76afa5" stroke-width=".9" opacity=".7" fill="none">
 <path d="M94 202h233M118 215V58M302 219V58M210 9v224M100 75h216M97 192h228" stroke-dasharray="5 5"/>
 <path d="M101 76h-9m4.5-4v8m220 128h10m-5-5v10M86 195h13m-6-5v10M315 74h10m-5-5v10"/>
 <path d="M110 84v96m-3-92 3-5 3 5m-6 87 3 5 3-5"/>
 </g>
 <ellipse cx="221" cy="201" rx="107" ry="24" fill="#78b8a9" opacity=".15"/>
 <g stroke="#205f59" stroke-width="1.65" stroke-linejoin="round">
 <path d="M128 76v113a82 23 0 0 0 164 0V76" fill="url(#steel)" opacity=".66"/>
 <ellipse cx="210" cy="76" rx="82" ry="23" fill="#e9fffb"/>
 <ellipse cx="210" cy="76" rx="73" ry="17" fill="url(#metal)"/>
 <path d="M137 76a73 17 0 0 1 146 0v104a73 20 0 0 1-146 0z" fill="url(#steel)"/>
 <ellipse cx="210" cy="181" rx="73" ry="20" fill="#199d92"/>
 <path d="M138 110v70a72 20 0 0 0 144 0v-70z" fill="url(#aqua)" opacity=".9" stroke="none"/>
 <path d="M138 97v13a72 20 0 0 0 144 0V97" fill="url(#metal)"/>
 <ellipse cx="210" cy="97" rx="72" ry="20" fill="#bae5de"/>
 <path d="M138 83v13a72 20 0 0 0 144 0V83" fill="url(#steel)"/>
 <ellipse cx="210" cy="83" rx="72" ry="20" fill="#ebfaf7"/>
 <ellipse cx="210" cy="83" rx="55" ry="14" fill="#ccebe5" stroke-width="1"/>
 <path d="M186 78v5a24 7 0 0 0 48 0v-5" fill="url(#metal)"/>
 <ellipse cx="210" cy="78" rx="24" ry="7" fill="#e3f4ef"/>
 <path d="M196 20v57a14 4.5 0 0 0 28 0V20" fill="url(#steel)"/>
 <ellipse cx="210" cy="20" rx="14" ry="4.5" fill="#f6fffc"/>
 <g fill="#16867c" stroke="none" opacity=".87">
 ${[[155,139],[178,150],[166,171],[208,146],[219,182],[242,158],[266,133],[256,179],[194,181],[193,162],[226,165],[265,151],[153,158],[236,138]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(2+i%3*.65)+'"/>').join('')}
 </g>
 <path d="M129 75a81 23 0 0 0 162 0v114a81 23 0 0 1-162 0z" fill="#eaffff" fill-opacity=".25"/>
 <path d="M135 85v101q0 5 9 9m139-107v98m-125-82v91" stroke="white" opacity=".7" stroke-width="4" fill="none"/>
 <path d="M128 181a82 23 0 0 0 164 0v9a82 23 0 0 1-164 0z" fill="url(#metal)"/>
 <path d="M146 126Q209 151 274 126V178Q221 207 146 178z" fill="none" stroke="#086c63" stroke-dasharray="5 4" stroke-width="1.6"/>
 </g>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M246 58V20" stroke="#0c756d" stroke-width="3" marker-end="url(#tip)"/>
 <path d="M47 147H126" stroke="#eb8335" stroke-width="3.6" marker-end="url(#hot)"/>
 <path d="M169 76 129 43H54M258 131l56-27h71M252 163l63 15h67" stroke="#347c73" stroke-width="1.1"/>
 </g>
 <g fill="#185f58" font-size="13" letter-spacing="1">
 <circle cx="169" cy="76" r="3"/><circle cx="258" cy="131" r="3"/><circle cx="252" cy="163" r="3"/>
 <text x="56" y="36">活塞</text><text x="319" y="97">系统边界</text><text x="319" y="171">气体</text>
 <g font-size="22" font-family="Georgia,serif" font-style="italic"><text x="262" y="38">W</text><text fill="#db722a" x="59" y="136">Q</text></g>
 </g>`;
function heroArt(l){
 const drawings=[
 piston,
 `<g fill="none" stroke="#28796e" stroke-width="2">
 <path marker-end="url(#tip)" d="M82 195V30M78 191H356"/>
 <path d="M123 191Q135 39 186 54T317 191" fill="#a1e3d6" fill-opacity=".45"/>
 <path d="M104 50Q121 100 144 100H245Q284 101 338 156" stroke="#ef9248" stroke-width="3"/>
 <path d="M144 100v91m101 0v-91m-52 0v91" stroke-dasharray="5 4" stroke-width="1.4"/>
 <g fill="#128877"><circle cx="144" cy="100" r="5"/><circle cx="245" cy="100" r="5"/></g>
 <circle cx="193" cy="100" r="6" fill="#ff9945" stroke="white"/></g>
 <g fill="#1e635c" font-size="14"><text x="62" y="33">p</text><text x="361" y="209">v</text><text x="154" y="214">液汽共存区</text><text x="201" y="45">临界点</text><text x="275" y="90">等温线</text></g>`,
 `<g stroke="#24665e" stroke-width="2"><path d="M65 77h120v53H65q-12-27 0-53ZM248 113h100q15 29 0 57H248" fill="url(#steel)"/>
 <path d="M143 39 277 75v100l-134 36Z" fill="url(#aqua)"/><path d="m143 39 21-7 134 36v100l-21 7V75z" fill="url(#steel)"/><path d="M277 75l21-7"/>
 <g fill="none" stroke="#0c756d" stroke-width="3" marker-end="url(#tip)"><path d="M39 103h79"/><path d="M311 143h73"/><path d="M209 74V18"/></g></g>
 <text x="45" y="63">流入</text><text x="323" y="100">流出</text><text x="227" y="32">功</text><text x="182" y="129" fill="#125953" font-weight="bold">控制体</text>`,
 `<rect x="103" y="17" width="210" height="39" rx="9" fill="#ffe4be" stroke="#dd8841"/><rect x="103" y="182" width="210" height="39" rx="9" fill="#d0e5fd" stroke="#438bb5"/>
 <circle cx="208" cy="119" r="38" fill="url(#aqua)" stroke="#147067" stroke-width="2"/>
 <g fill="none" stroke-width="3"><path d="M208 56v24" stroke="#eb8335" marker-end="url(#hot)"/><path d="M208 158v21"/><path d="M248 119h88" stroke="#0c756d" marker-end="url(#tip)"/></g>
 <g text-anchor="middle"><text x="208" y="42">高温热源</text><text x="208" y="207">低温热源</text><text x="208" y="124">热机</text><text x="288" y="109">输出功</text><text x="171" y="75">吸热</text><text x="171" y="175">排热</text></g>`,
 `<g fill="none" stroke="#176d62" stroke-width="2"><path d="M94 192V28M91 190H346" marker-end="url(#tip)"/><path d="M139 49q28 56 160 70v48q-112-10-160-78Z" fill="#7edcca" fill-opacity=".5" stroke-width="3"/>
 <path d="M139 89q36 63 160 78M139 89v101m160-24v24" stroke-dasharray="5 4" stroke-width="1.2"/>
 <path d="M187 78l17 9" stroke="#eb8335" marker-end="url(#hot)"/><path d="M260 157l-24-6" marker-end="url(#tip)"/></g>
 <text x="74" y="32">p</text><text x="350" y="207">v</text><text x="178" y="207">循环示意</text><text x="111" y="49">3</text><text x="111" y="99">2</text><text x="310" y="118">4</text><text x="310" y="170">1</text>`,
 `<path d="M68 68h104v35h78V68h102v104H68Z" fill="#b3e4db" stroke="#28776e" stroke-width="2"/><g fill="none" stroke="#0c756d" stroke-width="2.5" marker-end="url(#tip)"><path d="M113 60v32"/><path d="M306 60v32"/></g>${Array.from({length:36},(_,i)=>'<circle cx="'+(85+(i%12)*22+(i%3)*4)+'" cy="'+(114+Math.floor(i/12)*22+i%5)+'" r="6" fill="'+(i%3?'#1eaa96':'#ed9850')+'"/>').join('')}
 <text x="98" y="53">气体 A</text><text x="271" y="53">气体 B</text><text x="179" y="202">混合气体</text>`,
 `<g stroke="#256762" stroke-width="2" fill="url(#aqua)"><circle cx="215" cy="116" r="46"/><circle cx="123" cy="163" r="33" fill="url(#steel)"/><circle cx="307" cy="163" r="33" fill="url(#steel)"/><path stroke-width="10" d="M150 151l27-14m75 0 27 14"/></g><g font-size="24" text-anchor="middle"><text x="215" y="125">O</text><text x="123" y="172">H</text><text x="307" y="172">H</text></g><text x="171" y="45">水分子 H₂O</text>`,
 `<g stroke="#28766b" stroke-width="2" fill="url(#steel)"><path d="M60 43q100 7 112 36c33 46 93 3 179-33v26q-125 56-178 33Q143 78 60 70Z"/><path transform="translate(0 240) scale(1 -1)" d="M60 43q100 7 112 36c33 46 93 3 179-33v26q-125 56-178 33Q143 78 60 70Z"/></g><path d="M49 120h324" stroke="#0c756d" stroke-width="3" marker-end="url(#tip)"/><path d="M202 58v126" stroke="#31756b" stroke-dasharray="4 4"/><text x="182" y="46">喉部</text><text x="210" y="219" text-anchor="middle">渐缩渐扩喷管</text><text x="78" y="107">流入</text><text x="307" y="107">流出</text>`
 ];
 return '<svg class="blueprint" aria-hidden="true" viewBox="0 0 420 240" fill="#215d56" font-size="15">'+sketchDefs+diagram(l,drawings)+'</svg>'
}
function systemArt(i){
 const mug=`<path d="M100 48h9c20 0 15 30-6 30h-7" fill="none" stroke="#246e62" stroke-width="10"/><path d="M100 48h9c20 0 15 30-6 30h-7" fill="none" stroke="#9adfd0" stroke-width="6"/>
 <path d="M35 38h68l-4 44q-1 11-30 11T39 82Z" fill="url(#aqua)" stroke="#21695f" stroke-width="2"/>
 <path d="M44 49l3 30q1 5 9 6" stroke="white" stroke-opacity=".8" stroke-width="4" fill="none"/>
 <ellipse cx="69" cy="38" rx="34" ry="10" fill="#e1fff6" stroke="#21695f" stroke-width="2"/><ellipse cx="69" cy="39" rx="28" ry="6.5" fill="#c47a3b"/>
 <path d="M56 27C48 18 63 16 55 7M70 25C62 17 78 12 70 3M83 26C75 20 89 16 83 9" stroke="#5ca798" stroke-width="2.6" fill="none"/>`;
 const jar=`<g stroke="#2d6389" stroke-width="1.9"><path d="M41 35q-5 4-5 14v30q0 14 35 14t35-14V49q0-9-6-14" fill="#edf7ff"/>
 <path d="M41 53v25q0 10 30 10t30-10V53Z" fill="url(#blue)" stroke="none"/><ellipse cx="71" cy="53" rx="30" ry="7" fill="#a4d8fb" stroke="none"/>
 <path d="M35 23v12c0 13 72 13 72 0V23" fill="#5d91b4"/><ellipse cx="71" cy="23" rx="36" ry="10" fill="#b7dbf5"/>
 <path d="M58 21v-8q0-5 13-5t13 5v8" fill="#739fc0"/><ellipse cx="71" cy="13" rx="13" ry="5" fill="#deecf6"/>
 <path d="M47 45v31q0 4 6 5" fill="none" stroke="white" stroke-width="4"/></g>`;
 const flask=`<g stroke="#965a2c" stroke-width="1.9"><path d="M47 26v55q0 13 24 13t24-13V26" fill="url(#heat)"/><path d="M47 42c0 9 48 9 48 0v30c0 9-48 9-48 0Z" fill="#fff2d7"/><path d="M47 27v8c0 9 48 9 48 0v-8" fill="#b77936"/>
 <path d="M46 12v15c0 9 50 9 50 0V12" fill="#f7b45a"/><ellipse cx="71" cy="12" rx="25" ry="7" fill="#ffe0a0"/><path d="M54 39v42m0-64v9" fill="none" stroke="white" stroke-opacity=".65" stroke-width="4"/>
 <path d="M71 54l7 3v6q0 4-7 7-7-3-7-7v-6z" fill="#ffce72" stroke-width="1.3"/></g>`;
 return '<svg aria-hidden="true" viewBox="0 0 142 103" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="74" cy="90" rx="'+[43,43,36][i]+'" ry="8" fill="currentColor" opacity=".12"/>'+[mug,jar,flask][i]+'</svg>';
}

// 不同循环的状态点沿用正课的图号。示意图不按物性数据比例绘制。
function cycleArt(id){
 const [names,points]={
  14:[['汽轮机','冷凝器','水泵','锅炉'],[1,2,3,4]],
  17:[['压缩机','加热器','涡轮','冷却器'],[1,2,3,4]],
  18:[['压缩机','冷凝器','节流阀','蒸发器'],[1,2,4,5]]
 }[id];

 return `<g fill="none" stroke="#0c756d" stroke-width="2.4" marker-end="url(#tip)">
 <path d="M210 49H319V101"/><path d="M319 124V194H257"/><path d="M210 194H101V146"/><path d="M101 124V49H163"/></g>
 ${[[135,49],[319,81],[280,194],[101,162]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="#0c756d"/><text x="${x+[0,12,0,-20][i]}" y="${y+[-10,4,22,4][i]}">${points[i]}</text>`).join('')}
 ${[[210,49],[319,123],[210,194],[101,123]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><rect x="-44" y="-20" width="88" height="40" rx="9" fill="${['锅炉','加热器','冷凝器'].includes(names[i])?'#ffe7c7':'#edfffb'}" stroke="#3f867d" stroke-width="1.5"/><text y="6" text-anchor="middle" font-size="17">${names[i]}</text></g>`).join('')}
 <g fill="none" stroke="#4a9b8c" stroke-width="2.7" marker-end="url(#tip)"><path d="M186 124a24 24 0 0 1 38-21"/><path d="M234 122a24 24 0 0 1-38 21"/></g>`;
}
function chartArt(id){
 const axes=`<g fill="none" stroke="#207469" stroke-width="1.7" marker-end="url(#tip)"><path d="M84 199V23"/><path d="M79 194H356"/></g><text x="64" y="31" font-style="italic">p</text><text x="354" y="211" font-style="italic">v</text>`;
 if([4,6].includes(id))return axes+`<g fill="none" stroke-linecap="round" stroke-width="3.2"><path stroke="#e88a3a" d="M144 28Q172 110 327 130"/><path stroke="#188e7d" d="M117 45Q138 132 327 154"/></g><text x="275" y="104">高温</text><text x="275" y="176">低温</text><text x="140" y="219">理想气体等温线</text>`;
 if(id===3)return axes.replace(">v</text>",">V</text>")+`<path d="M128 73H304V194H128Z" fill="#7bd3be" opacity=".6"/><path d="M128 73H304" stroke="#0c756d" stroke-width="2.5"/><path d="M192 73h27" stroke="#0c756d" stroke-width="2.7" marker-end="url(#tip)"/><path stroke="#23746c" stroke-dasharray="5 4" d="M128 75V194M304 75V194"/><text x="121" y="215">V₁</text><text x="296" y="215">V₂</text><text x="191" y="139">W &gt; 0</text><text x="174" y="53">定压膨胀</text>`;
 const at=id===16;
 return axes+`<g fill="none" stroke="#176d62" stroke-width="2.3">
 <path d="${at?'M133 40Q175 143 313 166H232Q149 138 133 97Z':'M133 40Q158 114 306 129V168Q164 148 133 97Z'}" fill="#7bdcc6" fill-opacity=".5"/>
 <path d="M133 93V46" stroke="#eb8335" marker-end="url(#hot)"/><path d="${at?'M287 166H256':'M306 136v25'}" marker-end="url(#tip)"/></g>
 <text x="109" y="43">${at?4:3}</text><text x="109" y="104">${at?3:2}</text>
 ${at?'<text x="319" y="172">1</text><text x="221" y="184">2</text>':'<text x="316" y="134">4</text><text x="316" y="173">1</text>'}
 <text x="210" y="220" text-anchor="middle">${at?'阿特金森循环':'奥托循环'}</text>`
}
function vesselArt(id){
 const tank=id===9;
 return `<g stroke="#336f69" stroke-width="2"><rect x="133" y="45" width="154" height="146" rx="27" fill="url(#steel)"/>
 <rect x="143" y="55" width="134" height="126" rx="22" fill="#efffff"/>
 <path opacity="${tank?0:1}" d="M144 106Q180 118 216 106T276 106V159Q276 180 254 180H165Q144 180 144 159Z" fill="url(#aqua)" stroke-width="1"/>
 ${tank?'<path d="M61 67h89v24H61" fill="url(#metal)"/>':'<path d="M210 24c-4 11-8 15-8 20a8 8 0 0 0 16 0c0-5-4-9-8-20Z" fill="#69c4fd"/>'}</g>
 <g fill="#18857a">${[...(tank?[[185,130],[218,145],[240,116],[257,159],[167,156],[208,120],[193,167],[158,116]]:[]),[156,75],[180,91],[225,68],[247,83],[202,78],[261,95],[230,92],[263,69]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
 ${tank?'<path d="M29 79h100" stroke="#0c756d" stroke-width="3" marker-end="url(#tip)"/><text x="56" y="54">充入</text>':''}
 <text x="210" y="216" text-anchor="middle">${tank?'储罐内质量增加':'冷却到露点后凝水'}</text>`;
}
function diagram(l,base){
 if([3,4,6,15,16].includes(l.id))return chartArt(l.id);
 if([14,17,18].includes(l.id))return cycleArt(l.id);
 if(l.id===7)return piston;
 if(l.id===9||l.id===20)return vesselArt(l.id);
 if(l.id===13)return base[2].replace('控制体','压缩机').replace('M209 74V18','M209 18V74').replace('>功<','>输入功<');
 return base[l.ch-1];
}
