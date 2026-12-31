# Noon videos 31 Dec - 3 Jan (approved calendar, 30 Dec). 40-55 s. Quotes are sourced.
import re,json
import scripts_v2 as S2
n=S2.n;MW,UM,FS,ND=5,8,4,1
E={
71:[("Mats is seventeen. The umpire has just told him, he won the biggest match of his life. And Mats says no.",.7,.92,"Mats is 17.|The umpire|has just told him|he won|the biggest match|of his life.|And Mats says no.",0,"Dm Bb",40,26,.3),
("Match point. Jose hits the ball. Out! The umpire says it's over, and climbs down.",.6,.93,"Match point.|José hits the ball.|Out!|The umpire says|it's over|and climbs down.",0,"F C Dm",48,36,.2),
("Jose is begging. But the umpire won't listen.",.6,.92,"José is begging.|But the umpire|won't listen.",0,"Gm",44,28,.26),
("And Mats doesn't move. He thinks that ball was in.",.7,.88,"And Mats|doesn't move.|He thinks that ball|was in.",0,"Dm",34,18,.36),
("So the boy who won, walks up to the umpire. And says,",.3,.91,"So the boy who won|walks up|to the umpire.|And says,",0,"Bb C",40,26,.28),
("I can't win like this. The ball was good.",.8,.9,"“I can't win|like this.|The ball was good.”",'MW',"",38,22,.3),
("The umpire is sure it was out. But he lets them play it again.",.6,.91,"The umpire is sure|it was out.|But he lets them|play it again.",0,"F C",44,30,.24),
("Now Mats could lose it all. They hit. And hit. Then, the net.",.7,.91,"Now Mats|could lose it all.|They hit.|And hit.|Then,|the net.",0,"Gm A",42,30,.26),
("Mats wins. Again. And this time, he earned it.",.6,.87,"Mats wins.|Again.|And this time,|he earned it.",0,"Dm F",54,48,.18),
("I've never known a gesture like that, on match point before.",.7,.92,"“I've never known|a gesture like that|on match point before.”",'UM',"Bb C",48,36,.22),
("The umpire gave him the win. He gave it back.",.7,.86,"The umpire|gave him the win.|He gave it back.",0,"Dm C F",50,42,.22),
("Send this to someone, who does the right thing, even when it costs them.",1.2,.9,"Send this to someone|who does the right thing|even when|it costs them.",0,"Bb F",54,48,.18)],
72:[("This mountain killed Furdiki's husband. One year later, it killed Nima's. Now they want to climb it.",.7,.91,"This mountain killed|Furdiki's husband.|1 year later,|it killed Nima's.|Now they want|to climb it.",0,"Am F",38,22,.32),
("Furdiki's husband fixed the ladders on Everest. He fell. Nima's husband was on the same ice, when the avalanche came.",.7,.93,"Furdiki's husband|fixed the ladders|on Everest.|He fell.|Nima's husband|was on the same ice|when the avalanche came.",0,"Dm Am",34,18,.36),
("The two mothers meet. They share everything. Then one day, Furdiki says,",.3,.91,"The 2 mothers meet.|They share everything.|Then one day,|Furdiki says,",0,"F C",40,26,.28),
("Let's go climbing, Mount Everest.",.5,.92,"“Let's go climbing|Mount Everest.”",'FS',"",44,30,.24),
("It is impossible!",.7,.9,"“It is impossible!”",'ND',"",40,26,.26),
("But they train. And in twenty nineteen, they go.",.7,.92,"But they train.|And in 2019,|they go.",0,"G Am F",48,38,.2),
("On the ice, Nima reaches the place where her husband died. She closes her eyes. And she prays.",.9,.88,"On the ice,|Nima reaches the place|where her husband died.|She closes her eyes.|And she prays.",0,"Dm Am",32,14,.38),
("Then they climb on. And at five twenty five, there is nothing left to climb.",.6,.9,"Then they climb on.|And at 5:25,|there is nothing left|to climb.",0,"F G Am",50,42,.2),
("They hold each other. And they cry.",.7,.86,"They hold each other.|And they cry.",0,"F C",56,50,.18),
("We climbed Everest not just for us. But also, for other women like us.",.7,.92,"“We climbed Everest|not just for us,|but also|for other women|like us.”",'FS',"G Am",48,38,.22),
("The mountain took their husbands. It gave them each other.",.7,.86,"The mountain|took their husbands.|It gave them|each other.",0,"F G",50,42,.22),
("Send this to a woman, who never stopped climbing.",1.2,.88,"Send this to a woman|who never|stopped climbing.",0,"C F C",54,48,.18)]}
G=globals()
for k,P in E.items():
    paras=[];mu=[];seen={}
    for i,(t,pa,sp,sh,v,ch,vel,st,arp) in enumerate(P):
        d=dict(text=t,pause=pa if i==len(P)-1 else round(pa*.72,2),speed=sp,show=sh)
        if v:d['sid']=G[v]
        paras.append(d);ws=[n(w) for w in sh.replace('|',' ').split()]
        if ch:mu.append(["" if i==0 else ws[0],seen.get(ws[0],0),0 if i==0 else -.2,ch,vel,st,arp])
        for w in ws:seen[w]=seen.get(w,0)+1
    json.dump(dict(paras=paras,music=mu),open(f's{k}.json','w'),indent=1,ensure_ascii=False)
