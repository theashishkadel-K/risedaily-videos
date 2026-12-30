# Noon videos 31 Dec - 3 Jan (approved calendar, 30 Dec). 40-55 s. Quotes are sourced.
import re,json
import scripts_v2 as S2
n=S2.n;PB,BD,MV,AM,EZ,RC,DS,RP=8,5,4,1,7,5,5,8
E={
61:[("The race is over. Bjorn Dally has won gold. But he won't go and get his medal.",.7,.92,"The race is over.|Bjørn Dæhlie|has won gold.|But he won't go|and get his medal.",0,"Am F",38,24,.32),
("Because Philip is still out there. In the rain. Alone. Last.",.7,.89,"Because Philip|is still out there.|In the rain.|Alone.|Last.",0,"Dm",34,16,.36),
("Bjorn is the best skier in the world. Philip is from Kenya. Two years ago, he had never even seen snow.",.6,.93,"Bjørn is the best skier|in the world.|Philip is from Kenya.|2 years ago,|he had never even|seen snow.",0,"C G/B Am",44,26,.26),
("The medals are ready. Twenty minutes pass. Bjorn doesn't move.",.5,.9,"The medals are ready.|20 minutes pass.|Bjørn doesn't move.",0,"F G",42,28,.3),
("I wanted to wait for him.",.8,.9,"“I wanted to wait|for him.”",'BD',"",40,20,.3),
("Then, through the rain, a shape. Philip! He skis straight into Bjorn's arms.",.6,.92,"Then,|through the rain,|a shape.|Philip!|He skis straight|into Bjørn's arms.",0,"F G Am",50,42,.18),
("Keep up what you're doing. You're a champion, too.",.7,.9,"“Keep up|what you're doing.|You're a champion, too.”",'BD',"C F",48,34,.24),
("And the man who just came last, answers:",.3,.93,"And the man|who just came last|answers:",0,"",40,26,.26),
("I'll beat you, in Salt Lake City!",.6,.93,"“I'll beat you|in Salt Lake City!”",'PB',"G C",50,40,.2),
("That's the next Olympics.",.8,.92,"That's the next Olympics.",0,"",44,34,.24),
("They stay friends. And weeks later, Philip has a son. He names him, Dally.",.8,.89,"They stay friends.|And weeks later,|Philip has a son.|He names him|Dæhlie.",0,"Dm G C",48,44,.2),
("One came first. One came last. They left as friends.",.7,.86,"One came first.|One came last.|They left as friends.",0,"Am F G",48,42,.24),
("Send this to a friend, who'd wait for you.",1.2,.88,"Send this to a friend|who'd wait for you.",0,"F C",54,48,.18)],
62:[("Twenty metres from the finish, the girl in front falls. All Meghan has to do, is run past her.",.7,.93,"20 metres|from the finish,|the girl in front falls.|All Meghan has to do|is run past her.",0,"Em C",40,28,.28),
("Earlier today, Meghan won a state title. But in this race, she's dead last. And Arden is the only one she can still beat.",.6,.93,"Earlier today,|Meghan won|a state title.|But in this race,|she's dead last.|And Arden is the only one|she can still beat.",0,"G D/F# Em",44,26,.26),
("Arden is sixteen. She's blacking in and out. She falls, and falls again.",.7,.9,"Arden is 16.|She's blacking|in and out.|She falls,|and falls again.",0,"Em",32,14,.4),
("The rule? Help another runner, and you're disqualified.",.8,.92,"The rule?|Help another runner,|and you're disqualified.",0,"Am B7",38,24,.32),
("Meghan stops. And lifts her up.",.7,.86,"Meghan stops.|And lifts her up.",0,"C G",50,40,.2),
("The whole stadium stands. And one step from the line, she pushes Arden in front.",.6,.91,"The whole stadium stands.|And one step|from the line,|she pushes Arden|in front.",0,"D Em C",52,46,.18),
("She was ahead of me the whole race. She deserved to finish before me.",.7,.92,"“She was ahead of me|the whole race.|She deserved to finish|before me.”",'MV',"G D",46,34,.24),
("So Arden isn't last. Meghan is. And Arden says,",.3,.91,"So Arden isn't last.|Meghan is.|And Arden says,",0,"Em C",44,32,.26),
("I just couldn't believe what she did. Especially, pushing me in front of her.",.7,.93,"“I just couldn't believe|what she did.|Especially pushing me|in front of her.”",'AM',"G D",48,38,.22),
("Nobody disqualifies them.",.7,.9,"Nobody disqualifies them.",0,"C",48,40,.24),
("One girl fell. Two girls finished.",.7,.84,"One girl fell.|2 girls finished.",0,"Em D",50,44,.22),
("Send this to the friend, who'd carry you.",1.2,.88,"Send this to the friend|who'd carry you.",0,"C G",54,48,.18)],
63:[("At the airport, Emil slips a small parcel, into Ron's hand. Ron has no idea, what's inside.",.7,.92,"At the airport,|Emil slips|a small parcel|into Ron's hand.|Ron has no idea|what's inside.",0,"Dm Bb",38,24,.32),
("Ron Clarke breaks world record, after world record. But he has never won Olympic gold. His hero, Emil Zatopek, has four.",.6,.93,"Ron Clarke breaks|world record|after world record.|But he has never won|Olympic gold.|His hero,|Emil Zátopek,|has 4.",0,"F C Dm",46,30,.24),
("Emil shows Ron around Prague. Then he walks him, all the way to the plane. And says,",.15,.93,"Emil shows Ron|around Prague.|Then he walks him|all the way to the plane.|And says,",0,"Gm F",44,32,.26),
("Not out of friendship. But because you deserve it.",.8,.9,"“Not out of friendship,|but because|you deserve it.”",'EZ',"",40,26,.28),
("Ron is scared. Is he smuggling something? So he hides, in the plane's tiny toilet. And slowly, he unwraps it.",.7,.91,"Ron is scared.|Is he smuggling|something?|So he hides|in the plane's tiny toilet.|And slowly,|he unwraps it.",0,"Dm A",34,18,.36),
("It's Emil's own Olympic gold medal.",.7,.87,"It's Emil's own|Olympic gold medal.",0,"Bb F",54,48,.18),
("Ron sits there. And cries.",.7,.84,"Ron sits there.|And cries.",0,"C Dm",42,30,.28),
("No one cherishes any gift more than I do. Not because of what it is. But because of the man, whose spirit it represents.",.8,.94,"“No one cherishes any gift|more than I do.|Not because|of what it is,|but because of the man|whose spirit|it represents.”",'RC',"Bb F C",48,36,.22),
("One of them won it. Both of them earned it.",.7,.86,"One of them won it.|Both of them earned it.",0,"Gm C",48,42,.24),
("Send this to a friend, who deserves more than they got.",1.2,.89,"Send this to a friend|who deserves more|than they got.",0,"Bb F",54,48,.18)],
64:[("Two men are about to race at the Olympics. One is sure, he'll come last. The other, has a broken rib.",.6,.92,"2 men are|about to race|at the Olympics.|One is sure|he'll come last.|The other has|a broken rib.",0,"D G",40,26,.3),
("I think there is a very big chance, I will finish last.",.8,.92,"“I think there is|a very big chance|I will finish last.”",'DS',"",36,20,.32),
("Dachhiri Sherpa is a bricklayer, from Nepal. He's forty-four. Until he was thirty-three, he had never skied.",.6,.92,"Dachhiri Sherpa|is a bricklayer|from Nepal.|He's 44.|Until he was 33,|he had never skied.",0,"Bm G D",44,26,.26),
("Behind him is Roberto, from Peru. The pain is so bad, he has to stop, again and again.",.4,.92,"Behind him is Roberto,|from Peru.|The pain is so bad|he has to stop|again and again.",0,"Em A",38,22,.3),
("I was in a lot of pain.",.7,.88,"“I was in|a lot of pain.”",'RP',"",34,16,.34),
("Dachhiri crosses the line. And he isn't last. He can go and rest now.",.6,.9,"Dachhiri crosses the line.|And he isn't last.|He can go|and rest now.",0,"G D",48,38,.24),
("But he turns around. And he waits.",.8,.86,"But he turns around.|And he waits.",0,"Bm G",40,24,.32),
("Ten minutes later, here comes Roberto. Slow. Hurting. Last.",.6,.89,"10 minutes later,|here comes Roberto.|Slow.|Hurting.|Last.",0,"Em G",46,34,.26),
("And the man who was sure he'd be last, is standing there, to meet him. So is the Olympic champion.",.8,.9,"And the man who was sure|he'd be last|is standing there|to meet him.|So is|the Olympic champion.",0,"D A/C# Bm G",58,54,.16),
("Someone has to come last. Nobody has to come last alone.",.7,.86,"Someone has to come last.|Nobody has to|come last alone.",0,"G A",50,42,.22),
("Send this to someone, who shouldn't be alone today.",1.2,.89,"Send this to someone|who shouldn't be|alone today.",0,"G D",54,48,.18)]}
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
