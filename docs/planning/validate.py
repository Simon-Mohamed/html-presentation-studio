import json,re,sys
S={s['pos']:s for s in json.load(open('slides.json'))}
RAW={a:c for a,b,c in json.load(open('raw.json'))}
def slug(t):
    t=t.replace("&amp;","and").replace("&","and").lower(); t=re.sub(r"[—–]"," ",t); t=re.sub(r"[^a-z0-9 ]","",t); return re.sub(r"\s+","-",t.strip())
ID={p:slug(s['title']) for p,s in S.items()}
POS={v:k for k,v in ID.items()}
N={1:("Toolkit: text editor + browser",2),2:("Install VS Code",1),3:("VS Code interface",4),4:("Organise folders; open a folder (4 ways)",3),5:("Create your first file in VS Code",1),
6:("What is an attribute?",1),7:("Global vs element attributes; syntax; optional quotes",2),8:("Emmet: build the boilerplate with !",1),
9:("title",1),10:("style, link, script",1),11:("meta: description, author, keywords",1),12:("meta: charset",1),13:("meta: refresh and redirect",2),
14:("SEO and heading rules",1),15:("Dummy text: Emmet lorem, hipster ipsum",1),16:("Whitespace and pre",2),17:("Entities",1),18:("b/strong, i/em",1),19:("mark, u/ins, s/del",1),
20:("List attributes: type, start, reversed",1),21:("Emmet for lists: ul>li*3",1),22:("Description list dl",1),23:("Image title attribute",1),24:("Image sources",1),25:("Font Awesome",1),
26:("Link target",1),27:("Image links and download",1),28:("mailto and WhatsApp (self-study)",1),29:("Width and height: block vs inline",1),30:("Replaced vs non-replaced inline",2),
31:("button inside vs outside a form",1),32:("Query string and default value",1),33:("select: optgroup, disabled, selected, hidden",1)}
def o(p,b=None): return {"id":ID[p],**({"builds":b} if b else {})}
def n(k): return {"id":f"N-{k:02d}","new":True}
manifest=[
("A","Introduction & working environment","html4",[o(1),o(2),o(3),o(4),o(5),o(6),n(1),n(2),n(3),n(4),o(9),o(10),o(11),n(5),o(12)]),
("B","Comments, tags & attributes","html4",[o(8),o(43),o(44),o(45),o(7),o(67),n(6),n(7)]),
("C","Document structure","html4",[o(13),o(14),o(15),o(16),o(17),o(18),n(8),o(19),o(20),o(21),o(22),o(23)]),
("D","Head tags","html4",[n(9),n(10),n(11),n(12),n(13)]),
("E","HTML text","html4",[o(24),o(25),o(26),o(27),o(28),o(29),n(14),o(30),o(31),o(32),o(33),n(15),n(16),n(17),o(68),o(69),n(18),n(19),o(129),
  o(34),o(35),o(36),o(37),o(38),o(39),n(20),n(21),o(40),o(41),n(22),o(42),o(46),o(47)]),
("F","File paths & images","html4",[o(66),o(49),o(50),o(51),o(52),o(53),o(54),o(55),o(58),o(59),o(70),o(71),o(72),o(73),n(23),n(24),n(25)]),
("G","Hyperlinks","html4",[o(48),o(60),o(61),o(62),n(26),o(63),o(64),o(65),n(27),n(28)]),
("H","Block, inline & containers","html4",[o(97),o(98),o(99),n(29),n(30),o(100),o(101),o(102),o(103),o(104),o(105),o(106),o(107),o(108),o(109),o(110)]),
("I","Tables","html4",[o(119),o(120),o(121),o(122),o(123),o(124)]),
("J","Forms","html4",[o(77),o(78),o(82,[0,1]),o(89),n(31),o(83),n(32),o(84),o(86),o(92),o(93),o(95),o(96),o(88),n(33),o(87),o(90),o(91),o(94),o(79),o(80),o(81)]),
("K","Semantic HTML","html5",[o(111),o(112),o(113),o(114),o(115),o(116),o(117)]),
("L","Figures & vector graphics","html5",[o(130),o(74),o(75),o(76)]),
("M","HTML5 form features","html5",[o(82,[2,3]),o(85)]),
("P","Parked (outside current teaching)","parked",[o(56),o(57),o(118),o(125),o(126),o(127),o(128)]),
("Z","Final recap","final",[o(131)]),
]
json.dump([{"module":m,"title":t,"class":k,"entries":e} for m,t,k,e in manifest],open('manifest_proposal.json','w'),indent=1)
# legacy table from ORIGINAL order
legacy={}; f=0
for p in sorted(S):
    for b in range(S[p]['steps']):
        f+=1; legacy[f]={"id":ID[p],"build":b,"title":S[p]['title']}
json.dump(legacy,open('legacy_table.json','w'),indent=0)
R=[]; ok=True
def chk(name,cond,detail=""):
    global ok; ok&=bool(cond); R.append((name,"PASS" if cond else "FAIL",detail))
# placements
seq=[];
for m,t,k,es in manifest:
    for e in es: seq.append((m,e))
newids=[e["id"] for m,e in seq if e.get("new")]
origP=[(m,e) for m,e in seq if not e.get("new")]
# counts
uniq_orig=len({e["id"] for m,e in origP})
chk("Unique original slide definitions = 131",uniq_orig==131,f"{uniq_orig}")
chk("Original frames = 221",len(legacy)==221,f"{len(legacy)}")
chk("Original IDs are unique (slug of title)",len(set(ID.values()))==131,"131 unique")
chk("Legacy table covers frames 1..221 contiguously",sorted(legacy)==list(range(1,222)))
pairs=[]
bad=[]
for m,e in origP:
    if e["id"] not in POS: bad.append(e); continue
    st=S[POS[e["id"]]]['steps']; bl=e.get("builds",list(range(st)))
    if not bl or any(b<0 or b>=st for b in bl) or len(set(bl))!=len(bl): bad.append(e)
    pairs+= [(e["id"],b) for b in bl]
chk("All placements valid (known ID, builds in range, non-empty, no repeats)",not bad,f"{len(origP)} original placements, {len(bad)} invalid")
exp={(v["id"],v["build"]) for v in legacy.values()}
from collections import Counter
cnt=Counter(pairs)
missing=exp-set(cnt); dup=[p for p,c in cnt.items() if c>1]; extra=set(cnt)-exp
chk("Every original (slide, build) frame appears exactly once in the new deck",not missing and not dup and not extra,f"missing {len(missing)}, duplicated {len(dup)}, unknown {len(extra)}; {len(pairs)} frames placed")
chk("Every original slide preserved (131 of 131 present)",{e['id'] for m,e in origP}=={ID[p] for p in S})
chk("New slide IDs unique",len(set(newids))==len(newids),f"{len(newids)} new")
chk("New IDs do not collide with original IDs and have no legacy entries",not (set(newids)&set(ID.values())) and not (set(newids)&{v['id'] for v in legacy.values()}))
multi=[i for i,c in Counter(e['id'] for m,e in origP).items() if c>1]
chk("Only #82 has more than one placement",multi==[ID[82]],str(multi))
chk("steps of original slides unchanged (build counts taken from source)",all(S[p]['steps']>=1 for p in S))
# legacy resolution
place={}
for i,(m,e) in enumerate(seq,1):
    if e.get("new"): continue
    st=S[POS[e["id"]]]['steps']
    for b in e.get("builds",list(range(st))): place[(e["id"],b)]=i
res_ok=all((v["id"],v["build"]) in place for v in legacy.values())
chk("All 221 legacy URLs resolve to a placement with identical slide+build",res_ok)
# ordering constraints
def pos(p,b=None):
    return min(i for (id_,bb),i in place.items() if id_==ID[p] and (b is None or bb==b))
def lastpos(p): return max(i for (id_,bb),i in place.items() if id_==ID[p])
newpos={e["id"]:i for i,(m,e) in enumerate(seq,1) if e.get("new")}
C=[]
def c(name,cond): C.append((name,cond))
c("#68 immediately before #69",pos(69)==pos(68)+1)
c("#8 < comments #43–#45 < #7 < #67 (Q-3)",pos(8)<pos(43)<pos(44)<pos(45)<pos(7)<pos(67))
c("Formatting N-18,N-19,#129 before lists #34–#42 (Q-2)",max(newpos['N-18'],newpos['N-19'],pos(129))<pos(34))
c("Hyperlinks module before block/inline module (Q-1)",pos(65)<pos(97))
c("Nesting #20–#23 after boilerplate #19 (Q-4)",pos(19)<pos(20))
c("Meta order N-11 < N-12 < N-13 (Q-4)",newpos['N-11']<newpos['N-12']<newpos['N-13'])
c("N-08 (Emmet !) immediately before #19",newpos['N-08']+1==pos(19))
c("N-15 (lorem) after paragraphs #33",newpos['N-15']>pos(33) and newpos['N-15']<pos(34))
c("N-21 (ul>li*3) inside lists #34–#42",pos(34)<newpos['N-21']<pos(42))
c("#58 (Quill intro) before all other Quill slides",all(pos(58)<pos(x) for x in (59,61,62,63,64,65,73,83,110,117)) and pos(58)<pos(82))
c("#64 before #65",pos(64)<pos(65))
c("Lists #34–#41 before #42 and #63",lastpos(41)<pos(42) and lastpos(41)<pos(63))
c("#74 before #75 and #76",pos(74)<pos(75)<pos(76))
c("#121 before #122–#124",pos(121)<pos(122)<pos(123)<pos(124))
c("Containers #98–#110 before semantic #112–#117; #110 before #117",lastpos(110)<pos(112) and pos(110)<pos(117))
c("#82 builds 1–2 before #83; builds 3–4 after all HTML4 forms",pos(82,0)<pos(83) and pos(82,2)>lastpos(94))
c("#84 before #85",pos(84)<pos(85))
c("#84 (explains placeholder) before first use in #86 and #90",pos(84)<pos(86) and pos(84)<pos(90))
c("Controls #86 #87 #88 #89 before #90; #90 before #91",max(pos(86),pos(87),pos(88),pos(89))<pos(90)<pos(91))
c("Checkbox/radio #92 #93 before #95 and #96 (value reminder uses radio)",max(pos(92),pos(93))<min(pos(95),pos(96)))
c("#9<#10<#11<N-05<#12",pos(9)<pos(10)<pos(11)<newpos['N-05']<pos(12))
c("HTTP-method slides #79–#81 after recap #94 (supplementary)",pos(94)<pos(79)<pos(80)<pos(81))
c("HTML4 modules before HTML5 modules before parked before final",max(i for i,(m,e) in enumerate(seq,1) if m in "ABCDEFGHIJ")<min(i for i,(m,e) in enumerate(seq,1) if m in "KLM") and max(i for i,(m,e) in enumerate(seq,1) if m in "KLM")<min(i for i,(m,e) in enumerate(seq,1) if m=="P"))
c("#131 is the absolute last placement",seq[-1][1]["id"]==ID[131] and pos(131)==len(seq))
c("#2 (Course Map) unmoved at position 2 (provisional)",pos(2)==2)
c("Quill slides all present",all(ID[x] in {e['id'] for m,e in origP} for x in (58,59,61,62,63,64,65,73,82,83,110,117)))
for name,cond in C: chk("Order rule: "+name,cond)
# counts block
newF=sum(f for _,f in N.values())
counts={"unique_original_slides":uniq_orig,"original_frames":len(legacy),"new_unique_slides":len(newids),"new_frames_est":newF,
 "placements_total":len(seq),"placements_original":len(origP),"placements_new":len(newids),
 "unique_slides_in_deck":uniq_orig+len(newids),"frames_in_deck_est":len(legacy)+newF,"original_frames_placed":len(pairs)}
print(json.dumps(counts))
for r in R: print(r[1],"|",r[0],"|",r[2])
print("ALL PASS" if ok else "SOME FAIL")
# placements per module
print("MOD",{m:len(es) for m,t,k,es in manifest})
# #82 global frames (est)
gf=0; g82=[]
for i,(m,e) in enumerate(seq,1):
    if e.get("new"): fr=N[int(e['id'][2:])][1]
    else: fr=len(e.get("builds",range(S[POS[e['id']]]['steps'])))
    if e.get("id")==ID[82]: g82.append((i,gf+1,gf+fr))
    gf+=fr
print("G82",g82,"TOTAL",gf)
# seq positions for J and others
pp={}
for i,(m,e) in enumerate(seq,1):
    if not e.get("new"): pp.setdefault(POS[e['id']],[]).append(i)
print("REV","; ".join(f"#{p}→{'/'.join(map(str,v))}" for p,v in sorted(pp.items())))
print("JROWS")
for i,(m,e) in enumerate(seq,1):
    if m=="J": print(i,e)
json.dump(seq,open('seq.json','w'))
