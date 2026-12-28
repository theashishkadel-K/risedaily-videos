import json
def P(t,p,s=.92,show=None):
    d=dict(text=t,pause=p,speed=s)
    if show:d['show']=show
    return d
S={}
S[21]=dict(paras=[
P("This old man is about to beat every runner here, by ten hours.",.35,show="This old man|is about to beat|every runner here,|by 10 hours."),
P("Watch what he does at night.",.6),
P("He's sixty-one. A potato farmer. And this race is eight hundred and seventy-five kilometres long.",.4,show="He's 61.|A potato farmer.|And this race is|875 kilometres long."),
P("By the end of the first day, he's far behind.",.6,.9,show="By the end|of the first day,|he's far behind."),
P("That night, the others stop to sleep.",.5,.88,show="That night,|the others stop to sleep."),
P("Cliff Young wakes up in the dark, and just starts running.",.7,.88,show="Cliff Young|wakes up in the dark,|and just starts running."),
P("To keep going, he imagined he was back home, chasing his sheep, trying to outrun a storm.",.7,.88,show="To keep going,|he imagined|he was back home,|chasing his sheep,|trying to outrun a storm."),
P("Five days later, he won.",.7,.88,show="Five days later,|he won."),
P("He didn't even know there was prize money. And he felt bad taking it. So he gave most of it to the other runners.",.8,.88,show="He didn't even know|there was prize money.|And he felt bad taking it.|So he gave most of it|to the other runners."),
P("So if you feel too slow, or too late, keep moving.",.7,.86,show="So if you feel too slow,|or too late,|keep moving."),
P("Send this to someone who thinks it's too late.",1.2,.9,show="Send this to someone|who thinks it's too late.")],
music=[["",0,0,"Dm",0,30,0],["that",0,-.2,"Dm Bb",38,0,.3],["to",3,-.2,"F C/E Dm Bb",44,34,.25],["five",0,-.3,"C F",56,56,.14],["he",4,-.1,"Dm Bb F C",48,36,.24],["so",1,-.1,"Bb C",52,46,.2],["send",0,-.1,"Bb F",54,48,.17]])
S[22]=dict(paras=[
P("This boy has just lost his father.",.4,.9,show="This boy|has just lost his father."),
P("In a few hours, he has to bat. Watch what he chooses.",.7,.9,show="In a few hours,|he has to bat.|Watch what he chooses."),
P("He's eighteen. He's forty, not out, and his team is in trouble.",.6,.9,show="He's 18.|He's 40, not out,|and his team|is in trouble."),
P("At three in the morning, his father died in his arms.",.9,.85,show="At 3 in the morning,|his father died|in his arms."),
P("He called his coach, crying.",.5,.86,show="He called his coach,|crying."),
P("A teammate told him, you can go home. But he said, this is what my father would have wanted.",.7,.88,show="A teammate told him,|you can go home.|But he said,|this is what my father|would have wanted."),
P("So Virat Kohli walked out to bat. He made ninety. His team was saved.",.7,.88,show="So Virat Kohli|walked out to bat.|He made 90.|His team was saved."),
P("Then he went home, to say goodbye. And he made his brother a promise. I will play for India.",.9,.86,show="Then he went home,|to say goodbye.|And he made his brother|a promise.|I will play for India."),
P("So if you're carrying something heavy today, you don't have to be okay. Just take one step.",.7,.86,show="So if you're carrying|something heavy today,|you don't have to be okay.|Just take one step."),
P("Send this to someone who's missing somebody.",1.2,.88,show="Send this to someone|who's missing somebody.")],
music=[["",0,0,"Bm G",36,24,.34],["he's",0,-.2,"Em F#m",0,30,0],["at",0,-.3,"Bm",40,0,.4],["he",2,-.2,"G Em",40,24,.32],["so",0,-.2,"D A G D",50,48,.2],["then",0,-.2,"Bm G",44,30,.3],["i",0,-.1,"A",54,56,.16],["so",1,-.15,"D A/C# G",48,40,.24],["send",0,-.1,"G D",50,46,.18]])
S[23]=dict(paras=[
P("One pound on this team. Guess how much it wins.",.5,show="£1 on this team.|Guess how much it wins."),
P("Five thousand pounds. Because nobody thinks they can do it.",.5,show="£5,000.|Because nobody thinks|they can do it."),
P("Now look at their striker.",.6,.9,show="Now look|at their striker."),
P("As a boy, he played for the club he loved. Then one day, they let him go. They said he was too small.",.9,.87,show="As a boy,|he played for|the club he loved.|Then one day,|they let him go.|They said|he was too small."),
P("It hurt so much, he quit football.",.8,.86,show="It hurt so much,|he quit football."),
P("When he came back, he played for thirty pounds a week, and worked in a factory all day.",.6,.88,show="When he came back,|he played for £30 a week,|and worked in a factory|all day."),
P("His name is Jamie Vardy. And in twenty sixteen, that team, Leicester City, won the league.",.6,.9,show="His name is Jamie Vardy.|And in 2016,|that team, Leicester City,|won the league."),
P("The boy who was too small, scored twenty-four goals.",.8,.88,show="The boy who was too small|scored 24 goals."),
P("So if someone once told you, you're not enough, remember. They were only guessing.",.8,.86,show="So if someone|once told you,|you're not enough,|remember.|They were only guessing."),
P("Send this to someone who was told no.",1.2,.9,show="Send this to someone|who was told no.")],
music=[["",0,0,"Em",0,32,0],["as",0,-.2,"G C",40,20,.3],["they",2,-.3,"Am",40,0,.36],["it",2,-.2,"Em",38,24,.34],["when",0,-.2,"C D",44,32,.24],["his",0,-.2,"G D Em C",54,54,.15],["the",2,-.1,"G/B C",50,46,.2],["so",1,-.15,"Em C",46,34,.26],["they",3,-.1,"D",52,46,.18],["send",0,-.1,"C G",54,48,.17]])
S[24]=dict(paras=[
P("Doctors said this girl would never walk. Count her gold medals.",.6,show="Doctors said this girl|would never walk.|Count her gold medals."),
P("She's the twentieth of twenty-two children. And polio has taken the strength from her left leg.",.6,.9,show="She's the 20th|of 22 children.|And polio|has taken the strength|from her left leg."),
P("Every week, her mother takes her fifty miles, to a hospital that will treat her.",.4,.88,show="Every week,|her mother takes her|50 miles,|to a hospital|that will treat her."),
P("Every day, her family takes turns, rubbing that little leg.",.7,.87,show="Every day,|her family takes turns|rubbing that little leg."),
P("Her doctor said, she'll never walk. Her mother said, she will.",.6,.86,show="Her doctor said,|she'll never walk.|Her mother said,|she will."),
P("And Wilma Rudolph believed her mother.",1.0,.85,show="And Wilma Rudolph|believed her mother."),
P("At nine, she took off the brace, and walked.",.7,.87,show="At 9,|she took off the brace,|and walked."),
P("At twenty, in Rome, she ran.",.4,.9,show="At 20, in Rome,|she ran."),
P("One. Two. Three gold medals.",.6,.88,show="One.|Two.|Three gold medals."),
P("The fastest woman in the world. Because somebody believed in her, before she could even stand.",.9,.86,show="The fastest woman|in the world.|Because somebody|believed in her,|before she could|even stand."),
P("If someone ever believed in you like that, send them this.",1.2,.88,show="If someone ever|believed in you like that,|send them this.")],
music=[["",0,0,"F Bb",0,28,0],["every",0,-.2,"F C/E Dm Bb",40,24,.28],["her",4,-.2,"Gm C",38,0,.34],["and",1,-.2,"F",48,40,.2],["at",0,-.2,"Bb C",46,34,.24],["at",1,-.1,"F Dm Bb C",56,58,.13],["because",0,-.1,"Dm Bb",52,46,.2],["if",0,-.1,"C F",54,48,.18]])
S[25]=dict(paras=[
P("He's broke, and he takes one bath a week, at a train station. Guess his name.",.7,show="He's broke,|and he takes|one bath a week,|at a train station.|Guess his name."),
P("He's twenty-one. His company has failed. Everyone who worked for him is gone.",.5,.9,show="He's 21.|His company has failed.|Everyone who worked for him|is gone."),
P("He sleeps in the office, and eats on credit.",.7,.88,show="He sleeps in the office,|and eats on credit."),
P("Some days, he just stands at the station, watching the trains leave, with tears in his eyes.",.6,.86,show="Some days,|he just stands|at the station,|watching the trains leave,|with tears in his eyes."),
P("I was all alone, he said.",1.0,.84,show="I was all alone,|he said."),
P("Then one day, he bought a ticket. And he got on one of those trains, with a cardboard suitcase, and forty dollars.",.7,.88,show="Then one day,|he bought a ticket.|And he got on|one of those trains,|with a cardboard suitcase,|and $40."),
P("Three months later, he started again.",.6,.88,show="Three months later,|he started again."),
P("His name was Walt Disney.",1.0,.86),
P("So if everything just fell apart, maybe this isn't the end. Maybe you're just at the station.",.8,.86,show="So if everything|just fell apart,|maybe this isn't the end.|Maybe you're just|at the station."),
P("Send this to someone who's starting over.",1.2,.9,show="Send this to someone|who's starting over.")],
music=[["",0,0,"Gm Eb",36,20,.32],["he",2,-.2,"Cm D",36,0,.34],["some",0,-.2,"Gm Eb Cm",42,28,.3],["i",0,-.2,"Gm",34,0,.42],["then",0,-.2,"Bb F/A Gm Eb",48,42,.2],["three",0,-.1,"F",52,50,.16],["his",1,-.1,"Bb",60,60,.12],["so",0,-.15,"Eb Bb/D Cm F",48,38,.24],["send",0,-.1,"Eb Bb",54,48,.17]])
S[26]=dict(paras=[
P("One marshmallow now, or two if you wait? Be honest. What would you do?",.6,show="1 marshmallow now,|or 2 if you wait?|Be honest.|What would you do?"),
P("In one small study, some kids gave up after three minutes. Others waited twelve.",.5,.9,show="In one small study,|some kids gave up|after 3 minutes.|Others waited 12."),
P("You'd think the first ones were just weak.",.6,.9,show="You'd think|the first ones|were just weak."),
P("But look what happened just before.",.6,.88,show="But look what happened|just before."),
P("A grown-up promised those kids something better. They waited. And she came back with nothing.",.9,.86,show="A grown-up promised|those kids|something better.|They waited.|And she came back|with nothing."),
P("For the other kids, the promise was kept.",.7,.88,show="For the other kids,|the promise was kept."),
P("That was the difference. The first kids weren't weak. They had just learned, that waiting doesn't pay.",.9,.86,show="That was the difference.|The first kids|weren't weak.|They had just learned|that waiting doesn't pay."),
P("So if you find it hard to wait for good things, maybe you're not lazy. Maybe someone broke a promise.",.9,.86,show="So if you find it hard|to wait for good things,|maybe you're not lazy.|Maybe someone|broke a promise."),
P("Tonight, keep one small promise, to yourself.",.7,.86,show="Tonight,|keep one small promise|to yourself."),
P("Send this to someone who always keeps their word.",1.2,.9,show="Send this to someone|who always keeps|their word.")],
music=[["",0,0,"C",0,26,0],["in",0,-.1,"Am F",38,0,.26],["but",0,-.2,"Dm",36,26,.34],["a",0,-.2,"Am E",40,24,.32],["and",0,-.1,"F",34,0,.4],["for",0,-.2,"C G/B",48,38,.2],["that",0,-.1,"Am F",44,30,.26],["so",0,-.15,"Dm Am F",42,34,.28],["tonight",0,-.1,"C G",54,50,.18],["send",0,-.1,"F C",54,48,.17]])
for k,v in S.items(): json.dump(v,open(f's{k}.json','w'),indent=1,ensure_ascii=False)
