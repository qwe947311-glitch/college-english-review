/*
 * 大学英语综合复习题库
 * 听力：全新版大学进阶英语·视听说教程 1（第二版）Unit 1–4
 * 语言练习：新大学英语·综合教程 2；内容依据用户提供的教材照片与汇总稿整理。
 * 数据完全内嵌，双击 index.html 即可使用。
 */
(function () {
  "use strict";

  const units = {
    lu1: { name: "Unit 1", title: "Identity", subtitle: "身份与面孔", page: "p.11" },
    lu2: { name: "Unit 2", title: "Sports", subtitle: "体育与极限运动", page: "p.23" },
    lu3: { name: "Unit 3", title: "The Night", subtitle: "睡眠、时差与夜猫子", page: "p.39" },
    lu4: { name: "Unit 4", title: "Fashion", subtitle: "时尚与复古衣着", page: "p.51" },
    u1: { name: "Unit 1", title: "追梦与成长", subtitle: "Creativity · Motivation · Success", page: "pp.19–22" },
    u2: { name: "Unit 2", title: "大学新生活", subtitle: "Campus · Responsibility · Growth", page: "pp.41–43" },
    u3: { name: "Unit 3", title: "历史与记忆", subtitle: "War · Media · Public Memory", page: "pp.61–63" },
    u4: { name: "Unit 4", title: "发展与全球视野", subtitle: "Innovation · Cooperation · Future", page: "pp.80–82" }
  };

  const typeMeta = {
    listening: {
      label: "听力选择", short: "听力", en: "Listening",
      description: "取自《全新版大学进阶英语·视听说教程 1（第二版）》Unit 1–4 的 PART V TEST YOUR LISTENING，按教材 Section A / B 分组复习。",
      how: "选择最佳答案；ABCD 对应教材选项。"
    },
    cloze: {
      label: "1.1 选词填空", short: "1.1", en: "Key Words & Expressions",
      description: "根据句意和语法，从词库中选词并改变词形。",
      how: "填写完整单词或短语，注意时态、单复数和大小写。"
    },
    replace: {
      label: "1.2 同义替换", short: "1.2", en: "Replace the Underlined Part",
      description: "用词库中的词或短语替换句中划线部分，必要时改变形式。",
      how: "填写替换后的词或短语；带介词的搭配需要写完整。"
    },
    pattern: {
      label: "Sentence Patterns", short: "句型", en: "Sentence Patterns",
      description: "根据中文提示和句型框补全英文句子。",
      how: "按关键词核对句型；参考答案给出自然、完整的写法。"
    }
  };

  const directions = {
    conversation: "In this section, you will hear a long conversation. At the end of the conversation, you will hear four questions. Both the conversation and the questions will be spoken only once. After you hear a question, choose the best answer.",
    passage: "In this section, you will hear a passage. At the end of the passage, you will hear three or four questions. Both the passage and the questions will be spoken only once. After you hear a question, choose the best answer."
  };

  const listening = [
    // Unit 1 · Identity
    { id:"l-u1-01", type:"listening", unit:"lu1", section:"Section A · Long Conversation", no:1, answer:"B", options:["The differences between human bodies.","The evolution of human faces.","The variation of human features.","The traits of human beings."] },
    { id:"l-u1-02", type:"listening", unit:"lu1", section:"Section A · Long Conversation", no:2, answer:"C", options:["By their height.","By their gait.","By their facial features.","By their expressions."] },
    { id:"l-u1-03", type:"listening", unit:"lu1", section:"Section A · Long Conversation", no:3, answer:"A", options:["Smell.","Face.","Height.","Gait."] },
    { id:"l-u1-04", type:"listening", unit:"lu1", section:"Section A · Long Conversation", no:4, answer:"A", options:["Facial traits are independent of other facial traits, unlike most bodily traits.","Facial traits are more unique than other bodily traits.","People with widely spaced eyes have longer noses.","People with longer arms don't have longer legs."] },
    { id:"l-u1-05", type:"listening", unit:"lu1", section:"Section B · Passage", no:5, answer:"D", options:["Faces and culture.","Distinct facial features.","Unique facial expressions.","Diversity of faces."] },
    { id:"l-u1-06", type:"listening", unit:"lu1", section:"Section B · Passage", no:6, answer:"C", options:["Ethnicity.","Nationality.","Identity.","Community."] },
    { id:"l-u1-07", type:"listening", unit:"lu1", section:"Section B · Passage", no:7, answer:"B", options:["Sense and respect.","Sensitivity and respect.","Sensitive respect.","Sensitively respect."] },

    // Unit 2 · Sports
    { id:"l-u2-01", type:"listening", unit:"lu2", section:"Section A · Long Conversation", no:1, answer:"C", options:["Women's Ice Hockey World Cup.","Women's Baseball World Cup.","Women's Football World Cup.","Women's Basketball World Cup."] },
    { id:"l-u2-02", type:"listening", unit:"lu2", section:"Section A · Long Conversation", no:2, answer:"A", options:["Australia.","China.","New Zealand.","Auckland."] },
    { id:"l-u2-03", type:"listening", unit:"lu2", section:"Section A · Long Conversation", no:3, answer:"B", options:["In Sydney.","In Auckland.","In Brisbane.","In Beijing."] },
    { id:"l-u2-04", type:"listening", unit:"lu2", section:"Section A · Long Conversation", no:4, answer:"C", options:["They are called the \"steel roses.\"","They show the country's passion.","They are brave and courageous.","They can play the third-place match."] },
    { id:"l-u2-05", type:"listening", unit:"lu2", section:"Section B · Passage", no:5, answer:"B", options:["Traditional sports.","Adventure sports.","Sports meetings.","Youth sports."] },
    { id:"l-u2-06", type:"listening", unit:"lu2", section:"Section B · Passage", no:6, answer:"D", options:["Skiing.","Biking.","Jumping.","Climbing."] },
    { id:"l-u2-07", type:"listening", unit:"lu2", section:"Section B · Passage", no:7, answer:"C", options:["To experience great excitement.","To challenge themselves mentally and physically.","To experience and enjoy fears.","To have a deeper connection to nature."] },

    // Unit 3 · The Night
    { id:"l-u3-01", type:"listening", unit:"lu3", section:"Section A · Long Conversation", no:1, answer:"A", options:["Los Angeles.","New York.","San Francisco.","Washington D.C."] },
    { id:"l-u3-02", type:"listening", unit:"lu3", section:"Section A · Long Conversation", no:2, answer:"B", options:["It was hard for Linda to fall asleep last night.","If you are very tired in the afternoon, you'd better sleep for hours.","Travelling between different time zones changes one's internal clock.","Trying to sleep for the whole flight might help you feel better."] },
    { id:"l-u3-03", type:"listening", unit:"lu3", section:"Section A · Long Conversation", no:3, answer:"A", options:["Jet lag.","Lifestyles.","Healthy habits.","Sleeping problems."] },
    { id:"l-u3-04", type:"listening", unit:"lu3", section:"Section A · Long Conversation", no:4, answer:"D", options:["Try to adapt to the local time.","Sleep for the whole flight.","Stay awake for the whole flight.","Take sleeping pills during the flight."] },
    { id:"l-u3-05", type:"listening", unit:"lu3", section:"Section B · Passage", no:5, answer:"C", options:["For six years.","For six months.","For six years and six months.","For four years and six months."] },
    { id:"l-u3-06", type:"listening", unit:"lu3", section:"Section B · Passage", no:6, answer:"B", options:["Those who stay up late are more likely to die early.","Why those who stay up late are more likely to die early.","There is no connection between mortality and night-owl habits.","Night owls are more likely to have a range of health issues."] },
    { id:"l-u3-07", type:"listening", unit:"lu3", section:"Section B · Passage", no:7, answer:"D", options:["People staying up late live a busy life.","People staying up late try to get up early.","People staying up late have many health problems.","People staying up late have a higher risk of dying early."] },

    // Unit 4 · Fashion
    { id:"l-u4-01", type:"listening", unit:"lu4", section:"Section A · Long Conversation", no:1, answer:"C", options:["Doubtful.","Neutral.","Positive.","Objective."] },
    { id:"l-u4-02", type:"listening", unit:"lu4", section:"Section A · Long Conversation", no:2, answer:"C", options:["It helps us get new ideas.","It shows our sense of independence.","It shows our freedom and personality.","It connects us with the tradition."] },
    { id:"l-u4-03", type:"listening", unit:"lu4", section:"Section A · Long Conversation", no:3, answer:"D", options:["Not all people can afford fashionable clothes.","Clothes cannot create an image for the person who wears them.","Fashion cannot show a person's taste, values, personality and status.","It is a dishonest form of advertisement of artificial images."] },
    { id:"l-u4-04", type:"listening", unit:"lu4", section:"Section A · Long Conversation", no:4, answer:"D", options:["The influences of fashion.","Young people's attitude towards fashion.","The classic and best style of clothes.","Different attitudes toward fashion."] },
    { id:"l-u4-05", type:"listening", unit:"lu4", section:"Section B · Passage", no:5, answer:"D", options:["Around 15% of pollution caused by global transportation.","Around 50% of pollution caused by global transportation.","Around 50% of global greenhouse gas emissions.","Around 15% of global greenhouse gas emissions."] },
    { id:"l-u4-06", type:"listening", unit:"lu4", section:"Section B · Passage", no:6, answer:"D", options:["They like the old clothes.","They want to save money.","They consider it fashionable to wear used clothes.","They want to make better use of natural resources."] },
    { id:"l-u4-07", type:"listening", unit:"lu4", section:"Section B · Passage", no:7, answer:"C", options:["Vintage clothing is threatening the fashion industry.","People tend to purchase used clothing to save money.","Vintage clothing is becoming more and more popular.","Fashion companies are beginning to join the used clothing movement."] }
  ].map(q => ({ ...q, answerNote: "答案依据《全新版大学进阶英语·视听说教程 1（第二版）》教材照片中的手写标记整理。" }));

  // 1.1 Fill in the blanks。answers 的每个子数组对应一个空，数组内是自动判分接受的写法。
  const cloze = [
    // Unit 1 · pp.19–20
    { id:"c-u1-01", type:"cloze", unit:"u1", section:"1.1 选词填空", no:1, text:"Good teachers should encourage students to use their {{1}} to express themselves and make them feel proud of what they can achieve.", answers:[["creativity"]] },
    { id:"c-u1-02", type:"cloze", unit:"u1", section:"1.1 选词填空", no:2, text:"I've made new friends and am {{1}} at college. I think I'm enjoying being a college student.", answers:[["doing well"]] },
    { id:"c-u1-03", type:"cloze", unit:"u1", section:"1.1 选词填空", no:3, text:"People with disabilities want to be treated like everyone else and given equal opportunities. They do not want {{1}}.", answers:[["sympathy"]] },
    { id:"c-u1-04", type:"cloze", unit:"u1", section:"1.1 选词填空", no:4, text:"Life is full of {{1}}. We should be strong enough to face up to them.", answers:[["challenges"]] },
    { id:"c-u1-05", type:"cloze", unit:"u1", section:"1.1 选词填空", no:5, text:"A great pianist does not succeed overnight. His skills are developed {{1}}.", answers:[["over time"]] },
    { id:"c-u1-06", type:"cloze", unit:"u1", section:"1.1 选词填空", no:6, text:"It is reported that millions of people in the US are not covered by health {{1}}.", answers:[["insurance"]] },
    { id:"c-u1-07", type:"cloze", unit:"u1", section:"1.1 选词填空", no:7, text:"The party really {{1}} once again when the huge birthday cake was served.", answers:[["come to life"]] },
    { id:"c-u1-08", type:"cloze", unit:"u1", section:"1.1 选词填空", no:8, text:"The train must be running late; we should have got to Beijing {{1}}.", answers:[["by now"]] },
    { id:"c-u1-09", type:"cloze", unit:"u1", section:"1.1 选词填空", no:9, text:"How determined one is to achieve one's dream is clearly a sign that can be used to {{1}} success.", answers:[["predict"]] },
    { id:"c-u1-10", type:"cloze", unit:"u1", section:"1.1 选词填空", no:10, text:"Setting a goal and going {{1}} to achieve it can be a great test of one's will and perseverance.", answers:[["all the way"]] },
    { id:"c-u1-11", type:"cloze", unit:"u1", section:"1.1 选词填空", no:11, text:"The doctor tried to prevent the {{1}} spreading to other parts of the body.", answers:[["infection"]] },
    { id:"c-u1-12", type:"cloze", unit:"u1", section:"1.1 选词填空", no:12, text:"I was told that my computer wasn't powerful enough to run that {{1}}.", answers:[["software"]] },
    { id:"c-u1-13", type:"cloze", unit:"u1", section:"1.1 选词填空", no:13, text:"{{1}} executives (管理人员) usually have high salaries.", answers:[["Corporate","corporate"]] },
    { id:"c-u1-14", type:"cloze", unit:"u1", section:"1.1 选词填空", no:14, text:"The art exhibition is great; it's a pity you don't have time to go there but you can see it on your computer {{1}}.", answers:[["screen"]] },
    { id:"c-u1-15", type:"cloze", unit:"u1", section:"1.1 选词填空", no:15, text:"The researchers are concerned about the increasing {{1}} of the illness in the village.", answers:[["frequency"]] },

    // Unit 2 · pp.41
    { id:"c-u2-01", type:"cloze", unit:"u2", section:"1.1 选词填空", no:1, text:"Learn to listen to criticism but don't get {{1}} by it.", answers:[["crushed"]] },
    { id:"c-u2-02", type:"cloze", unit:"u2", section:"1.1 选词填空", no:2, text:"Students who think they have paid and can pass exams by right have come to college with a(n) {{1}} belief. They must earn grades.", answers:[["misguided"]] },
    { id:"c-u2-03", type:"cloze", unit:"u2", section:"1.1 选词填空", no:3, text:"Making mistakes is {{1}} as one grows up. What is important is to learn from them.", answers:[["inevitable"]] },
    { id:"c-u2-04", type:"cloze", unit:"u2", section:"1.1 选词填空", no:4, text:"Remember what our professor said. If you fail to complete your {{1}} on time, you may lose points for your final grade.", answers:[["assignments","assignment"]] },
    { id:"c-u2-05", type:"cloze", unit:"u2", section:"1.1 选词填空", no:5, text:"What's done is done. Believe me! You'll feel less pain in life if you learn to {{1}}.", answers:[["let go"]] },
    { id:"c-u2-06", type:"cloze", unit:"u2", section:"1.1 选词填空", no:6, text:"In the U.S., two thirds of students pay for college through {{1}} and will have to pay them back with interest after graduation.", answers:[["loans"]] },
    { id:"c-u2-07", type:"cloze", unit:"u2", section:"1.1 选词填空", no:7, text:"Wherever you go in China, it is a common sight that people {{1}} whether it is a restaurant, a bank, a hospital or a subway station.", answers:[["stand in line"]] },
    { id:"c-u2-08", type:"cloze", unit:"u2", section:"1.1 选词填空", no:8, text:"I'm really feeling {{1}}. I wish I had never said such stupid things in the presence of my friend.", answers:[["embarrassed"]] },
    { id:"c-u2-09", type:"cloze", unit:"u2", section:"1.1 选词填空", no:9, text:"If students are not satisfied with their grades, should the college allow them to {{1}} grades with their professors?", answers:[["negotiate"]] },
    { id:"c-u2-10", type:"cloze", unit:"u2", section:"1.1 选词填空", no:10, text:"The Minister of Education is visiting our campus, {{1}} by our university president.", answers:[["accompanied"]] },
    { id:"c-u2-11", type:"cloze", unit:"u2", section:"1.1 选词填空", no:11, text:"Our professor meets his advanced students once a week to hold a(n) {{1}} on adult development. He always invites us to attend it too.", answers:[["seminar"]] },
    { id:"c-u2-12", type:"cloze", unit:"u2", section:"1.1 选词填空", no:12, text:"No matter how big the campus is, I'm sure I can {{1}} around in a few days.", answers:[["find my way"]] },
    { id:"c-u2-13", type:"cloze", unit:"u2", section:"1.1 选词填空", no:13, text:"Several students have reported the loss of valuables in their dorms. Police are now investigating these serious {{1}}.", answers:[["incidents"]] },
    { id:"c-u2-14", type:"cloze", unit:"u2", section:"1.1 选词填空", no:14, text:"{{1}} my past language learning experiences, I've come to realize that practice makes perfect.", answers:[["Reflecting on","reflecting on"]] },
    { id:"c-u2-15", type:"cloze", unit:"u2", section:"1.1 选词填空", no:15, text:"Our university enrolls more students than our city's other two colleges {{1}}.", answers:[["combined"]] },

    // Unit 3 · pp.61
    { id:"c-u3-01", type:"cloze", unit:"u3", section:"1.1 选词填空", no:1, text:"The reports of terror attacks in Paris were {{1}} across newspapers and websites.", answers:[["splashed"]] },
    { id:"c-u3-02", type:"cloze", unit:"u3", section:"1.1 选词填空", no:2, text:"Today's assignment is to go to the library and {{1}} more about what happened to Jews during World War II.", answers:[["find out"]] },
    { id:"c-u3-03", type:"cloze", unit:"u3", section:"1.1 选词填空", no:3, text:"The bloody {{1}} in this war film are not suitable for young viewers.", answers:[["image","images"]] },
    { id:"c-u3-04", type:"cloze", unit:"u3", section:"1.1 选词填空", no:4, text:"All TV entertainment shows have been {{1}} because this is a special day for the state memorial service in Nanjing.", answers:[["cancelled","canceled"]] },
    { id:"c-u3-05", type:"cloze", unit:"u3", section:"1.1 选词填空", no:5, text:"The professor has just {{1}} a new book on war and world politics.", answers:[["come out with"]] },
    { id:"c-u3-06", type:"cloze", unit:"u3", section:"1.1 选词填空", no:6, text:"This is a precious photo of my family. Now beautifully {{1}}, it stands on my desk.", answers:[["framed"]] },
    { id:"c-u3-07", type:"cloze", unit:"u3", section:"1.1 选词填空", no:7, text:"Save some topics like income, love life and politics for {{1}} conversations.", answers:[["private"]] },
    { id:"c-u3-08", type:"cloze", unit:"u3", section:"1.1 选词填空", no:8, text:"Encryption (加密) should be used when a secret message is {{1}} online.", answers:[["delivered"]] },
    { id:"c-u3-09", type:"cloze", unit:"u3", section:"1.1 选词填空", no:9, text:"During the Cold War years of the last century, China made {{1}} achievements in developing nuclear (原子核的) weapons.", answers:[["remarkable"]] },
    { id:"c-u3-10", type:"cloze", unit:"u3", section:"1.1 选词填空", no:10, text:"Anyone who wants to complain about unfair treatment must {{1}} a written report to the committee (委员会).", answers:[["submit"]] },
    { id:"c-u3-11", type:"cloze", unit:"u3", section:"1.1 选词填空", no:11, text:"When you visit a new place, try to talk to {{1}} people and taste {{2}} food for a better understanding of the culture.", answers:[["local"],["local"]] },
    { id:"c-u3-12", type:"cloze", unit:"u3", section:"1.1 选词填空", no:12, text:"The word \"Nazi\" is {{1}} to come from the first letters of German words for Hitler's National Socialist German Workers' Party, but it may not be true.", answers:[["claimed"]] },

    // Unit 4 · pp.80–81
    { id:"c-u4-01", type:"cloze", unit:"u4", section:"1.1 选词填空", no:1, text:"His {{1}} as a soldier ended with injury to both eyes.", answers:[["career"]] },
    { id:"c-u4-02", type:"cloze", unit:"u4", section:"1.1 选词填空", no:2, text:"Hot money (热钱) flows around the world looking for investments that will {{1}} high returns.", answers:[["yield"]] },
    { id:"c-u4-03", type:"cloze", unit:"u4", section:"1.1 选词填空", no:3, text:"The Prime Minister's speech sent out a(n) {{1}} that his government is ready for peace negotiations.", answers:[["signal"]] },
    { id:"c-u4-04", type:"cloze", unit:"u4", section:"1.1 选词填空", no:4, text:"This morning Microsoft CEO Satya Nadella published a report on his {{1}} for the company's future.", answers:[["vision"]] },
    { id:"c-u4-05", type:"cloze", unit:"u4", section:"1.1 选词填空", no:5, text:"New China has been promoting closer {{1}} with other countries for world peace since its founding in 1949.", answers:[["cooperation"]] },
    { id:"c-u4-06", type:"cloze", unit:"u4", section:"1.1 选词填空", no:6, text:"Oil prices in China now follow {{1}} trends.", answers:[["global"]] },
    { id:"c-u4-07", type:"cloze", unit:"u4", section:"1.1 选词填空", no:7, text:"The actress decided to take advantage of her recent fame to {{1}} her own fashion brand (品牌).", answers:[["launch"]] },
    { id:"c-u4-08", type:"cloze", unit:"u4", section:"1.1 选词填空", no:8, text:"China didn't {{1}} its 2012 foreign trade goal due to the debt crisis in Europe.", answers:[["attain"]] },
    { id:"c-u4-09", type:"cloze", unit:"u4", section:"1.1 选词填空", no:9, text:"In the early days of his career, he {{1}} a team to attract overseas Chinese scientists to his university.", answers:[["headed"]] },
    { id:"c-u4-10", type:"cloze", unit:"u4", section:"1.1 选词填空", no:10, text:"Do you think college graduation, wedding and giving birth to babies are {{1}} events in your life?", answers:[["significant"]] }
  ];

  // 1.2 Replace the underlined part.
  const replace = [
    // Unit 1
    { id:"r-u1-01", type:"replace", unit:"u1", section:"1.2 同义替换", no:1, text:"I'm a tech fan and [[really like]] Apple products for their cool designs.", answers:[["big on","am big on","be big on"]] },
    { id:"r-u1-02", type:"replace", unit:"u1", section:"1.2 同义替换", no:2, text:"Instead of going to school, this disabled man taught himself [[through]] to college level.", answers:[["all the way"]] },
    { id:"r-u1-03", type:"replace", unit:"u1", section:"1.2 同义替换", no:3, text:"If you ask me what is my [[reason]] for becoming a teacher, I think I've always dreamed of becoming one because teaching is a creative job.", answers:[["motivation"]] },
    { id:"r-u1-04", type:"replace", unit:"u1", section:"1.2 同义替换", no:4, text:"I personally don't believe that there's a way of [[telling in advance]] how successful a little kid will become twenty years from now.", answers:[["predicting"]] },
    { id:"r-u1-05", type:"replace", unit:"u1", section:"1.2 同义替换", no:5, text:"I made up my mind to study computer science and became [[extremely interested]].", answers:[["hooked","was hooked","got hooked"]] },
    { id:"r-u1-06", type:"replace", unit:"u1", section:"1.2 同义替换", no:6, text:"He will not easily give up and will continue his [[long search for]] happiness.", answers:[["pursuit of"]] },
    { id:"r-u1-07", type:"replace", unit:"u1", section:"1.2 同义替换", no:7, text:"The questions were so [[simple]] that he easily passed the test.", answers:[["elementary"]] },
    { id:"r-u1-08", type:"replace", unit:"u1", section:"1.2 同义替换", no:8, text:"My father taught me to play [[traditional music]] on the flute when I was ten.", answers:[["folk"]] },
    { id:"r-u1-09", type:"replace", unit:"u1", section:"1.2 同义替换", no:9, text:"Since the debate, it seems that Dr. Smith's point of view has [[become dominant]].", answers:[["taken over"]] },

    // Unit 2
    { id:"r-u2-01", type:"replace", unit:"u2", section:"1.2 同义替换", no:1, text:"I'll never [[go to]] the little restaurant again! Their food made me sick.", answers:[["set foot in"]] },
    { id:"r-u2-02", type:"replace", unit:"u2", section:"1.2 同义替换", no:2, text:"Setting goals can help to strengthen your motivation and [[gain control]] of your life.", answers:[["take charge","take charge of"]] },
    { id:"r-u2-03", type:"replace", unit:"u2", section:"1.2 同义替换", no:3, text:"I wasn't really interested in math, but I [[managed to do it somehow]].", answers:[["muddled through"]] },
    { id:"r-u2-04", type:"replace", unit:"u2", section:"1.2 同义替换", no:4, text:"Just [[stay where you are]], and I'm going to call an ambulance.", answers:[["stay put"]] },
    { id:"r-u2-05", type:"replace", unit:"u2", section:"1.2 同义替换", no:5, text:"I threw a birthday party last Friday night, and Steve, as usual, had his girlfriend [[with him]].", answers:[["in tow"]] },

    // Unit 3
    { id:"r-u3-01", type:"replace", unit:"u3", section:"1.2 同义替换", no:1, text:"Baby boomers refer to those born after World War II when births [[increased suddenly]] in America.", answers:[["surged"]] },
    { id:"r-u3-02", type:"replace", unit:"u3", section:"1.2 同义替换", no:2, text:"Over time Steven Spielberg gained fame as a Hollywood director and [[became very successful]] in the film industry.", answers:[["make it big","made it big"]] },
    { id:"r-u3-03", type:"replace", unit:"u3", section:"1.2 同义替换", no:3, text:"[[Without doubt]], civilians (平民) are going to suffer great losses in war.", answers:[["definitely"]] },
    { id:"r-u3-04", type:"replace", unit:"u3", section:"1.2 同义替换", no:4, text:"Hundreds and thousands of people [[escaped out of]] their country after the civil war broke out in Syria.", answers:[["fled"]] },
    { id:"r-u3-05", type:"replace", unit:"u3", section:"1.2 同义替换", no:5, text:"Hitler was the leader of the Nazi party, commanding German forces [[during the whole period of]] World War II.", answers:[["throughout"]] },

    // Unit 4
    { id:"r-u4-01", type:"replace", unit:"u4", section:"1.2 同义替换", no:1, text:"Bar hopping (连续光顾几家酒吧) is [[an absolute no-no]] to footballers on the eve of a big game.", answers:[["off limits"]] },
    { id:"r-u4-02", type:"replace", unit:"u4", section:"1.2 同义替换", no:2, text:"[[In the beginning]] the tomatoes were green, but when they were ripe they turned bright red.", answers:[["At first","at first"]] },
    { id:"r-u4-03", type:"replace", unit:"u4", section:"1.2 同义替换", no:3, text:"Have you contacted the [[former]] owner of this house? Did he sell it directly to you?", answers:[["previous"]] },
    { id:"r-u4-04", type:"replace", unit:"u4", section:"1.2 同义替换", no:4, text:"I caught the flight [[all because of]] the ride you gave me.", answers:[["thanks to"]] },
    { id:"r-u4-05", type:"replace", unit:"u4", section:"1.2 同义替换", no:5, text:"Mary, I think you'd better change into something more [[suitable]] for your job interview.", answers:[["appropriate"]] }
  ];

  // Sentence Patterns。checks 的层级为：空 → 同义词组 → 任一词根/词组。
  const pattern = [
    // Unit 1 · how about …? / why not …?
    { id:"p-u1-01", type:"pattern", unit:"u1", section:"3 Sentence Patterns · how about / why not", no:1, zh:"我知道你已定了目标。那为什么不制定一个计划呢？", text:"I know you've set your goal. {{1}}?", answers:[["why not make a plan","why not make a plan for it"]], checks:[[["why not"],["plan"]]], tip:"why not + 动词原形，用反问提出建议。" },
    { id:"p-u1-02", type:"pattern", unit:"u1", section:"3 Sentence Patterns · how about / why not", no:2, zh:"当一扇门关闭了，另一扇门则为你打开。找找其他机会，怎么样？", text:"When one door closes, another opens for you. {{1}}?", answers:[["How about looking for other opportunities","how about looking for other opportunities","how about finding other opportunities"]], checks:[[["how about"],["look","looking","find","finding"],["opportunit"]]], tip:"how about + 动名词，用提问提出建议。" },
    { id:"p-u1-03", type:"pattern", unit:"u1", section:"3 Sentence Patterns · how about / why not", no:3, zh:"光学书本知识是不够的。为什么不通过业余打工来获得一些实际经验呢？", text:"It is not enough to learn from textbooks. {{1}} to gain some practical experiences?", answers:[["why not take a part time job","why not take a part-time job"]], checks:[[["why not"],["part time"],["job","work"]]], tip:"why not 后接动词原形；part time 也可规范写作 part-time。" },
    { id:"p-u1-04", type:"pattern", unit:"u1", section:"3 Sentence Patterns · how about / why not", no:4, zh:"学校目前没有提供社区服务的学生社团。跟你的同学们一起来办一个，怎么样？", text:"The school doesn't have a student society that provides community services. {{1}} with your classmates?", answers:[["How about starting one","how about starting one","how about setting one up"]], checks:[[["how about"],["start","starting","set up","setting up"],["one","society","club"]]], tip:"how about + doing；one 指代前面的 a student society。" },
    { id:"p-u1-05", type:"pattern", unit:"u1", section:"3 Sentence Patterns · how about / why not", no:5, zh:"如果我们都认为大学生活是一种新的成长体验，那么干嘛不更加积极地参加校园里的各项活动呢？", text:"If we agree that college life is a new experience for growing up, {{1}} various activities on campus?", answers:[["why not more actively take part in","why not take a more active part in","why not take part more actively in","why not participate more actively in"]], checks:[[["why not"],["more actively take part","take a more active part","take an active part","take part more actively","take part","participate"],["active","actively"]]], tip:"more actively take part in sth. 是最新手写答案；也可写作 take a more active part in sth.。" },

    // Unit 2 · one's heart/thoughts go(es) out to sb. / rather
    { id:"p-u2-01", type:"pattern", unit:"u2", section:"3 Sentence Patterns · heart goes out / rather", no:1, zh:"在美国，如果你的家人去世，朋友们会在慰问卡上写道：“请接受我的慰问”。", text:"In the U.S., if a family member of yours has died, your friends often write in their sympathy cards, \"{{1}}\".", answers:[["My heart goes out to you","My thoughts go out to you"]], checks:[[["my heart","my thoughts"],["goes out","go out"],["to you","to your family"]]], tip:"one's heart/thoughts go(es) out to sb. 表示对某人深感同情与慰问。" },
    { id:"p-u2-02", type:"pattern", unit:"u2", section:"3 Sentence Patterns · heart goes out / rather", no:2, zh:"当中国西南部发生地震时，我们对受灾的家庭满怀同情。", text:"When an earthquake happened in southwestern China, {{1}} who were affected.", answers:[["our hearts went out to the families","our thoughts went out to the families","our hearts went out to those"]], checks:[[["our hearts","our heart","our thoughts"],["went out","go out","goes out"],["to the families","to the affected families","to those","to them"]]], tip:"描述过去发生的事，用过去式 went out；the families 后接 who 引导的定语从句。" },
    { id:"p-u2-03", type:"pattern", unit:"u2", section:"3 Sentence Patterns · heart goes out / rather", no:3, zh:"尽管外面噪音很大，我的朋友 John 没有抱怨，而是依旧很专心地戴着耳机听音乐。", text:"It was very noisy outside but my friend John didn't complain. {{1}}. He remained focused on {{2}} on his earphones.", answers:[["Rather"],["listening to music"]], checks:[[["rather"]],[["listen","listening"],["music"]]], tip:"Rather 可单独用在句首，表示“相反、而是”；on 是介词，后接动名词 listening。" },
    { id:"p-u2-04", type:"pattern", unit:"u2", section:"3 Sentence Patterns · heart goes out / rather", no:4, zh:"改革开放前，这地方不是现在这样的繁荣城市，相反，它仅仅是一个小渔村。", text:"Before the reform and opening up, the place was not the prosperous city it is now. {{1}}.", answers:[["Rather, it was just a small fishing village","Rather, it was only a small fishing village"]], checks:[[["rather"],["small","little"],["fishing"],["village"]]], tip:"用 Rather 引出与前句相反的事实：It was just a small fishing village。" },
    { id:"p-u2-05", type:"pattern", unit:"u2", section:"3 Sentence Patterns · heart goes out / rather", no:5, zh:"在追梦的过程中，你需要在平的不是别人要你做什么，而是你自己真正想要做什么。", text:"What you need to care about in chasing your dream is not what others tell you to do, but {{1}}.", answers:[["rather what you truly want to do yourself","rather what you really want to do yourself","rather what you want to do yourself"]], checks:[[["rather"],["what"],["want","wish","desire"],["yourself","on your own"]]], tip:"not … but rather … 形成对比，rather 后接 what 引导的名词性从句。" },

    // Unit 3 · Do …, and … will … / (As) + adj./adv. + as …
    { id:"p-u3-01", type:"pattern", unit:"u3", section:"3 Sentence Patterns · Do…, and… / adj. + as…", no:1, zh:"只要相信你自己，你就会赢得演讲比赛。", text:"{{1}} you'll win the speech contest.", answers:[["Believe in yourself, and","Believe in yourself and"]], checks:[[["believe"],["yourself"],["and"]]], tip:"祈使句 + and + 陈述句：前面的条件成立，就会出现后面的结果。" },
    { id:"p-u3-02", type:"pattern", unit:"u3", section:"3 Sentence Patterns · Do…, and… / adj. + as…", no:2, zh:"如果您留下地址，下星期我们就把镶好镜框的照片送上门。", text:"{{1}} we'll deliver the framed picture to you next week.", answers:[["Leave your address, and","Leave your address and"]], checks:[[["leave","write","give"],["address"],["and"]]], tip:"Leave your address 是祈使句，and 后接将来时的结果。" },
    { id:"p-u3-03", type:"pattern", unit:"u3", section:"3 Sentence Patterns · Do…, and… / adj. + as…", no:3, zh:"只要听她讲一讲，你会惊叹她在学习英语方面所取得的了不起的进步。", text:"{{1}} the remarkable progress she has made in learning English.", answers:[["Just listen to her, and you'll be amazed at","Just listen to her and you will be amazed at","Listen to her, and you'll be amazed at"]], checks:[[["listen"],["her"],["and"],["amazed","amazing","surprised"],["at","by"]]], tip:"祈使句 + and + 将来时；be amazed at/by sth. 表示“对……感到惊叹”。" },
    { id:"p-u3-04", type:"pattern", unit:"u3", section:"3 Sentence Patterns · Do…, and… / adj. + as…", no:4, zh:"尽管他天资聪颖，终其一生却几乎没什么成就。", text:"{{1}} he achieved little throughout his life.", answers:[["Smart as he was","Clever as he was","Intelligent as he was","Brilliant as he was"]], checks:[[["smart","clever","intelligent","brilliant","talented"],["as"],["he"],["was"]]], tip:"as 引导让步状语从句时要倒装：形容词 + as + 主语 + be。" },
    { id:"p-u3-05", type:"pattern", unit:"u3", section:"3 Sentence Patterns · Do…, and… / adj. + as…", no:5, zh:"虽然我们想尽办法跟他取得联系并邀请他，但他就是没露面。", text:"{{1}} he did not show up.", answers:[["Hard as we tried to contact and invite him","Hard as we tried to contact him and invite him"]], checks:[[["hard"],["as"],["we"],["tried"],["contact"],["invite"]]], tip:"adv. + as + 主语 + 动词的倒装结构表示“尽管……”。" },

    // Unit 4 · as to / whatever & what subject clauses
    { id:"p-u4-01", type:"pattern", unit:"u4", section:"3 Sentence Patterns · as to", no:1, zh:"在外交政策方面，政治家主要听取专家们的意见。", text:"Politicians depend on experts for advice {{1}}.", answers:[["as to foreign policies","as to foreign policy"]], checks:[[["as to"],["foreign"],["polic"]]], tip:"as to 后可接名词、名词短语或 wh- 从句，表示“关于、至于”。" },
    { id:"p-u4-02", type:"pattern", unit:"u4", section:"3 Sentence Patterns · as to", no:2, zh:"您要知道，我不确定要不要把这话说出来。", text:"I'm not absolutely certain, you see, {{1}}.", answers:[["as to whether I should say it","as to whether I should say this"]], checks:[[["as to"],["whether"],["say"],["it","this","that"]]], tip:"as to whether + 主语 + 谓语，表示“至于是否……”。" },
    { id:"p-u4-03", type:"pattern", unit:"u4", section:"3 Sentence Patterns · as to", no:3, zh:"下午三点左右，市长要求拿出电力何时恢复的时间表。", text:"By 3 pm, the Mayor demanded a timetable {{1}}.", answers:[["as to when the power would be back on","as to when the power would return","as to when the electricity would be restored"]], checks:[[["as to"],["when"],["power","electricity"],["back","return","restored","on"]]], tip:"as to 后接 when 引导的宾语从句；注意使用过去时态。" },
    { id:"p-u4-04", type:"pattern", unit:"u4", section:"3 Sentence Patterns · as to", no:4, zh:"至于怎么坐公共汽车去上海博物馆，我还不清楚，因为我刚搬到上海。", text:"{{1}}, I'm not sure about it because I have just moved to Shanghai.", answers:[["As to how to get to Museum by bus","As to how to get to the Shanghai Museum by bus","As to how to go to the Shanghai Museum by bus","As to how to take a bus to the Shanghai Museum"]], checks:[[["as to"],["how"],["museum"],["bus"]]], tip:"按教材手写答案为 As to how to get to Museum by bus；完整表达也可写 the Shanghai Museum。" },
    { id:"p-u4-05", type:"pattern", unit:"u4", section:"3 Sentence Patterns · whatever / what 主语从句", no:1, zh:"改写：It remains unknown what caused the plane crash.", text:"{{1}}", answers:[["What caused the plane crash remains unknown.","What caused the plane crash is still unknown.","Whatever caused the plane crash remains unknown."]], checks:[[["what"],["caused"],["plane crash"],["unknown"]]], startsWith:["what","whatever"], tip:"把 what 引导的主语从句放到句首，原来的 it 形式主语不再需要。" },
    { id:"p-u4-06", type:"pattern", unit:"u4", section:"3 Sentence Patterns · whatever / what 主语从句", no:2, zh:"改写：I am amazed by what you told me this morning.", text:"{{1}}", answers:[["What you told me this morning amazes me.","What you told me this morning amazed me."]], checks:[[["what"],["you told me"],["this morning"],["amaze","surprise","astonish"]]], startsWith:["what","whatever"], tip:"把 what you told me this morning 变为主语从句，谓语随从句内容用单数。" },
    { id:"p-u4-07", type:"pattern", unit:"u4", section:"3 Sentence Patterns · whatever / what 主语从句", no:3, zh:"改写：As the earth cooled down, water began to appear on its surface. This is very important to the beginning of life.", text:"{{1}}", answers:[["What is very important to the beginning of life is that water began to appear on the earth's surface as it cooled down.","What was very important to the beginning of life was that water began to appear on the earth's surface as it cooled down."]], checks:[[["what"],["important"],["beginning of life"],["water"],["appear"],["surface"]]], startsWith:["what","whatever"], tip:"用 What is/was very important … is/was that … 把后一句改为主语从句结构；原时间状语从句保留。" }
  ];

  // 每个空对应的教材词库原形；词库展示顺序由题目顺序（也就是答案顺序）动态生成。
  const wordBankForms = {
    "c-u1-01":"creativity", "c-u1-02":"do well", "c-u1-03":"sympathy", "c-u1-04":"challenge", "c-u1-05":"over time",
    "c-u1-06":"insurance", "c-u1-07":"come to life", "c-u1-08":"by now", "c-u1-09":"predict", "c-u1-10":"all the way",
    "c-u1-11":"infection", "c-u1-12":"software", "c-u1-13":"corporate", "c-u1-14":"screen", "c-u1-15":"frequency",
    "c-u2-01":"crush", "c-u2-02":"misguide", "c-u2-03":"inevitable", "c-u2-04":"assignment", "c-u2-05":"let go",
    "c-u2-06":"loan", "c-u2-07":"stand in line", "c-u2-08":"embarrassed", "c-u2-09":"negotiate", "c-u2-10":"accompany",
    "c-u2-11":"seminar", "c-u2-12":"find one's way", "c-u2-13":"incident", "c-u2-14":"reflect on", "c-u2-15":"combine",
    "c-u3-01":"splash", "c-u3-02":"find out", "c-u3-03":"image", "c-u3-04":"cancel", "c-u3-05":"come out with",
    "c-u3-06":"frame", "c-u3-07":"private", "c-u3-08":"deliver", "c-u3-09":"remarkable", "c-u3-10":"submit",
    "c-u3-11":"local", "c-u3-12":"claim",
    "c-u4-01":"career", "c-u4-02":"yield", "c-u4-03":"signal", "c-u4-04":"vision", "c-u4-05":"cooperation",
    "c-u4-06":"global", "c-u4-07":"launch", "c-u4-08":"attain", "c-u4-09":"head", "c-u4-10":"significant",
    "r-u1-01":"be big on", "r-u1-02":"all the way", "r-u1-03":"motivation", "r-u1-04":"predict", "r-u1-05":"hook",
    "r-u1-06":"pursuit", "r-u1-07":"elementary", "r-u1-08":"folk", "r-u1-09":"take over",
    "r-u2-01":"set foot in", "r-u2-02":"take charge", "r-u2-03":"muddle through", "r-u2-04":"stay put", "r-u2-05":"in tow",
    "r-u3-01":"surge", "r-u3-02":"make it big", "r-u3-03":"definitely", "r-u3-04":"flee", "r-u3-05":"throughout",
    "r-u4-01":"off limits", "r-u4-02":"at first", "r-u4-03":"previous", "r-u4-04":"thanks to", "r-u4-05":"appropriate"
  };

  const glosses = {
    "creativity":"n. 创造力；创意", "do well":"做得好；表现出色", "sympathy":"n. 同情；慰问", "challenge":"n. 挑战；难题",
    "over time":"随着时间的推移；久而久之", "insurance":"n. 保险", "come to life":"活跃起来；恢复生气", "by now":"到现在；至今",
    "predict":"v. 预测；预言", "all the way":"一路上；自始至终；完全", "infection":"n. 感染", "software":"n. 软件",
    "corporate":"adj. 公司的；企业的", "screen":"n. 屏幕", "frequency":"n. 频率；发生次数",
    "crush":"v. 压垮；使极为难过", "misguide":"v. 误导", "inevitable":"adj. 不可避免的", "assignment":"n. 作业；任务",
    "let go":"放手；释怀", "loan":"n. 贷款", "stand in line":"排队", "embarrassed":"adj. 尴尬的；难堪的",
    "negotiate":"v. 协商；谈判", "accompany":"v. 陪伴；陪同", "seminar":"n. 研讨会", "find one's way":"找到路；摸索着前往",
    "incident":"n. 事件；事故", "reflect on":"反思；回顾", "combine":"v. 结合；合并",
    "splash":"v. 使醒目刊登；使成为头条", "find out":"查明；弄清", "image":"n. 图像；画面", "cancel":"v. 取消",
    "come out with":"出版；推出；发表", "frame":"v. 给……装框", "private":"adj. 私人的；私密的", "deliver":"v. 传递；投递；发表",
    "remarkable":"adj. 非凡的；显著的", "submit":"v. 提交；呈送", "local":"adj. 当地的；本地的", "claim":"v. 声称；宣称",
    "career":"n. 职业；生涯", "yield":"v. 产生；带来（收益）", "signal":"n. 信号；迹象", "vision":"n. 愿景；远见",
    "cooperation":"n. 合作；协作", "global":"adj. 全球的", "launch":"v. 推出；发起；创办", "attain":"v. 达到；实现",
    "head":"v. 领导；率领", "significant":"adj. 重要的；重大的",
    "faculty":"n. 全体教员；院系", "undertake":"v. 承担；着手做", "collection":"n. 收集；收藏品",
    "exclaim":"v. 惊叫；呼喊", "be prone to":"易于……；有……的倾向", "benefit":"v. 使受益；获益；n. 益处", "decline":"v. 下降；衰退；婉拒",
    "be big on":"非常喜欢；热衷于", "motivation":"n. 动力；动机", "hook":"v. 吸引；使着迷", "pursuit":"n. 追求；追寻",
    "elementary":"adj. 初级的；简单的", "folk":"adj. 民间的；民俗的；n. 民间音乐", "take over":"接管；占上风",
    "set foot in":"进入；踏进", "take charge":"负责；掌管", "muddle through":"勉强应付过去；糊里糊涂地完成",
    "stay put":"留在原地；不动", "in tow":"跟随；伴随", "surge":"v. 激增；猛增", "make it big":"大获成功；出名",
    "definitely":"adv. 肯定地；毫无疑问地", "flee":"v. 逃离；逃走", "throughout":"prep. 遍及；在整个……期间",
    "off limits":"禁止进入的；不准涉足的", "at first":"起初；一开始", "previous":"adj. 以前的；先前的",
    "thanks to":"多亏；由于", "appropriate":"adj. 合适的；恰当的"
  };

  const allQuestions = [...listening, ...cloze, ...replace, ...pattern];
  allQuestions.forEach(q => { if (wordBankForms[q.id]) q.bankWord = wordBankForms[q.id]; });

  const orderedBankWords = (type, unit) => {
    const seen = new Set();
    return allQuestions
      .filter(q => q.type === type && q.unit === unit && q.bankWord)
      .map(q => q.bankWord)
      .filter(word => !seen.has(word) && seen.add(word));
  };

  // 教材原词库中不会作为当前空格答案的多余选项；展示时排在本练习答案词之后。
  const extraBankWords = {
    u1: { cloze: ["pursuit", "motivation"], replace: [] },
    u2: { cloze: ["faculty", "undertake"], replace: [] },
    u3: { cloze: ["collection", "exclaim", "be prone to"], replace: [] },
    u4: { cloze: ["benefit", "decline"], replace: [] }
  };

  const wordBanks = Object.fromEntries(["u1","u2","u3","u4"].map(unit => [
    unit,
    {
      cloze: [...orderedBankWords("cloze", unit), ...extraBankWords[unit].cloze],
      replace: [...orderedBankWords("replace", unit), ...extraBankWords[unit].replace]
    }
  ]));

  const patternBoxes = {
    u1: ["how about …?", "why not …?"],
    u2: ["one's heart/thoughts go(es) out to sb.", "…rather…"],
    u3: ["Do …, and sb./sth. will …", "(As) + adj./adv. + as …（让步倒装）"],
    u4: ["as to + n. / wh- 从句", "主语从句：What / Whatever …"]
  };

  window.QUESTION_BANK = {
    units, typeMeta, directions, wordBanks, glosses, patternBoxes,
    questions: allQuestions
  };
})();


