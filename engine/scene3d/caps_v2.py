import json
D="3D illustration, not real footage. Voices are AI-generated."
P={
21:("Cliff Young, 61: The Alarm Clock Mistake That Made Him Win",
"In 1983, 61-year-old potato farmer Cliff Young lined up for an 875 km race from Sydney to Melbourne. On the first night his coach set the alarm hours too early by mistake. Cliff got up at 2 am and kept going. He won by about 10 hours, then gave most of his prize money away.\n\nWhat did you think you were too late for?",
"Cliff Young was losing. Then his coach set the alarm wrong ⏰\n\nHe got up at 2 am while everyone else slept. And he never stopped. He was 61.\n\nWhat did you think you were too late for? 👇\nSend this to someone who's about to give up.",
"An alarm clock set wrong made this 61-year-old farmer a legend.\n\nWho do you know who thinks it's too late?",
["All That's Interesting: https://allthatsinteresting.com/cliff-young","https://en.wikipedia.org/wiki/Cliff_Young_(athlete)"],"cliffyoung ultramarathon nevertoolate truestory"),
22:("Virat Kohli: He Lost His Father, Then Went Out to Bat",
"In December 2006, Virat Kohli was 18 and 40 not out overnight for Delhi when his father died in his arms at 3 am. That morning he told his coach he wanted to play. He made 90, helped save his team from the follow-on, and went straight to the funeral.\n\nWho are you doing it for?",
"Virat Kohli was 18 when his father died in his arms 💔\n\nA few hours later, he went out to bat. He didn't cry until his friends came to hold him.\n\nWho are you doing it for? 👇\nSend this to someone who's missing somebody.",
"His father died at 3 am. In the morning, he went out to bat.\n\nHe was 18. His name is Virat Kohli.\n\nWho are you doing it for?",
["Open Magazine: https://openthemagazine.com/features/cricket/the-enduring-power-of-virat-kohli","Kohli's interviews with National Geographic, CNN and Graham Bensinger"],"viratkohli cricket fatherandson truestory"),
23:("Jamie Vardy Was Told He's Too Small. Then He Won It All",
"Sheffield Wednesday let Jamie Vardy go at 16 because he was too small, and he stopped playing. He came back for £30 a week while working in a factory. In his first season at Leicester he told his manager he wasn't good enough. In 2016 they won the Premier League at 5000 to 1.\n\nWho told you that you were good enough?",
"They told Jamie Vardy he was too small ⚽\n\nHe quit football. He worked in a factory. Then one manager told him: you're good enough.\n\nWho said that to you? Tag them 👇",
"They told him he was too small. He quit football.\n\nThen one person said, you're good enough. His name is Jamie Vardy.\n\nWho said that to you?",
["Sports Illustrated, 2018 interview","Yorkshire Live","ESPN","Leicester City FC"],"jamievardy leicestercity football truestory"),
24:("Wilma Rudolph: The Girl Who Couldn't Walk Won 3 Golds",
"Wilma Rudolph had polio and wore a steel leg brace. Her doctor said she'd never walk. Her mother said she would. At Rome 1960 she won three Olympic golds, then said she would not come to a segregated homecoming. Her parade became one of the first integrated events in Clarksville, Tennessee.\n\nWho believed in you first?",
"Wilma Rudolph couldn't walk without a steel brace 🥇\n\nHer doctor said never. Her mother said, you will.\n\nThree Olympic golds later, she did something even bigger at home.\n\nWho believed in you first? 👇\nSend them this.",
"Her doctor said she'd never walk. Her mother said, you will.\n\nThree Olympic golds. And then something even bigger.\n\nWho believed in you first?",
["Outside","Biography.com","Encyclopedia.com","https://en.wikipedia.org/wiki/Wilma_Rudolph"],"wilmarudolph olympics believeinyourself truestory"),
25:("Walt Disney Couldn't Take the Job. He Had No Shoes",
"In 1922 Walt Disney was 20 and broke. A dentist phoned with a $500 film job, but Walt couldn't go: his only shoes were at the repair shop and he didn't have $1.50. The dentist drove over and paid for them. The studio still failed, and Walt left for California with $40 and started again. The phone call is as Walt told it.\n\nHas anyone ever bought you your shoes?",
"Walt Disney got the job that could save him. He couldn't go 👞\n\nHe had no shoes. And he didn't have $1.50 to get them back.\n\nThen the man on the phone said four words.\n\nWho showed up for you when you had nothing? 👇\nSend this to someone who's starting over.",
"The job that could save him was waiting. He had no shoes.\n\nHis name was Walt Disney.\n\nWho showed up for you when you had nothing?",
["MousePlanet (Walt's own telling): https://mouseplanet.com/the-whole-tooth-disney-and-dentistry/2115/","D23","The Walt Disney Family Museum"],"waltdisney startingover kindness truestory"),
26:("The Marshmallow Test: Why This Boy Couldn't Wait",
"In a 2013 University of Rochester study of 28 children, a grown-up first broke or kept two small promises, about crayons and stickers. Then came the marshmallow. Kids who had been let down waited about 3 minutes on average. The others waited about 12. It's one small study, so treat it as a clue, not a rule.\n\nWho always kept their promise to you?",
"This boy fails the marshmallow test. It's not his fault 🍡\n\nLook at what happened just before.\n\nWho always kept their promise to you? 👇\nSend them this.\n\n(One small study, 28 children, 2013.)",
"He fails the marshmallow test. And it's not his fault.\n\nLook at what happened just before.\n\nWho always kept their promise to you?",
["Kidd, Palmeri and Aslin 2013: https://pmc.ncbi.nlm.nih.gov/articles/PMC3730121/"],"marshmallowtest psychology promises parenting")}
for n,(t,y,i,f,src,h) in P.items():
    tags=' '.join('#'+x for x in h.split());assert len(t)<=60,(n,len(t));assert len(f.split('\n')[0])<80
    json.dump({"title":t,"youtube":f"{y}\n\n{D}\n\nSources:\n"+'\n'.join(src)+f"\n\n#shorts {tags}","instagram":f"{i}\n\n(3D illustration, AI voices)\n\n{tags}","facebook":f"{f}\n\n(3D illustration, AI voices)","approved":False},open(f"v2/day{n:03}.json","w"),indent=1,ensure_ascii=False)
