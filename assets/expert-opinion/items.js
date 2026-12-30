/* Everything the reviewers read is in this file. Edit it here; the form rebuilds itself.
   Each item: id (keep it unique and stable), text, and optionally
     tr    the Turkish wording, shown under the English
     note  what the item is meant to reach
   A section can also have "instructions" (text and tr), shown above its items.
   Each section is one step of the form. "periods" lists the time each teacher writes about.
   Change "version" whenever the wording changes, so that each answer is tied to what was reviewed. */
window.EXPERT_FORM = {
  version: "Round 2.1, Turkish draft 6",

  /* Reviews are e-mailed through Web3Forms with the same key as the contact page. */
  accessKey: "8c461ca6-ab9f-4d23-accd-fcb7efe24e05",
  contactEmail: "boran@bartin.edu.tr",

  intro: [
    "Thank you for giving your opinion on these 38 draft items. For each one, choose Keep, Revise or Drop. If you choose Revise or Drop, please add a short reason.",
    "Each item is shown in English and Turkish. The Turkish is the version written for teachers, so please judge that wording too, and say so if the two versions do not mean the same thing.",
    "Your answers are saved in this browser as you go, so you can stop and come back on the same device. Once you send them at the end, you can't open or change them again."
  ],

  about: {
    title: "About the study",
    paragraphs: [
      "The instruments are designed for three teachers of English as a foreign language, in their 2nd, 7th and 25th years, who began teaching in schools serving disadvantaged communities in Türkiye. The focus is on how their professional identities as English teachers form there, and on how they see themselves today.",
      "The design has three parts for each teacher: a short background form, three photo-narrative frames sent one at a time by e-mail, and one online interview. In each frame, the teacher chooses a photograph and writes a story about it with the help of sentence starters. All parts are designed to be used in Turkish.",
      "The framework is Kelchtermans's (2009) work on how teachers understand themselves: their self-image, their self-esteem, what they see as their task, why they teach and how they see their future. It also covers their beliefs about teaching and their vulnerability to conditions they do not control."
    ],
    questions: [
      "How do three EFL teachers narrate the formation of their identities as English teachers during their novice years in disadvantaged schools?",
      "How do the teachers understand themselves as English teachers today in relation to their early experiences in these schools?"
    ]
  },

  sections: [
    {
      id: "F1",
      title: "Frame 1: The beginning",
      description: "In this frame, a teacher writes a connected story about one photograph, using these sentences as a guide. They appear as one paragraph, in this order.",
      instructions: {
        text: "This study explores how English teachers who began their careers in schools serving disadvantaged communities tell the story of their first years and see themselves as teachers. In this frame, please write about [topic of the frame]. Choose one photograph from that period and write a connected story about it. Use the sentences to help you tell your story. You do not have to complete every one, and you can write more where you have more to say. Please avoid photographs in which students can be identified. Please do not write the names of schools, places or people; a general phrase such as “my classroom” is enough. Your answers will not be shared with your school or its administration.",
        tr: "Bu çalışma, mesleğe dezavantajlı topluluklara hizmet veren okullarda başlayan İngilizce öğretmenlerinin ilk yıllarını nasıl anlattıklarını ve kendilerini öğretmen olarak nasıl gördüklerini incelemektedir. Bu bölümde lütfen [bölümün konusu] hakkında yazın. O dönemden bir fotoğraf seçin ve onunla ilgili bağlantılı bir anlatı yazın. Cümleleri, anlatınızı oluşturmanıza yardımcı olması için kullanın. Hepsini tamamlamak zorunda değilsiniz; anlatacak daha çok şeyiniz olan yerlerde daha uzun yazabilirsiniz. Lütfen öğrencilerin tanınabileceği fotoğraflar kullanmayın. Okul, yer ve kişi adı yazmayın; “sınıfım” gibi genel bir ifade yeterlidir. Yanıtlarınız okulunuzla veya okul idaresiyle paylaşılmayacaktır."
      },
      periods: [["2nd-year teacher", "her first weeks at this school"], ["7th-year teacher", "her first year"], ["25th-year teacher", "her first years in her first school"]],
      items: [
        { id: "F1.1", text: "This photograph was taken in … (place, year). It shows … I chose it because …",
          tr: "Bu fotoğraf … (yer, yıl) çekildi. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F1.2", text: "At that time, the school where I worked was … My students were …",
          tr: "O dönemde çalıştığım okul … Öğrencilerim …" },
        { id: "F1.3", text: "My English lessons at that time were like this: … (describe a typical lesson)",
          tr: "O dönemde İngilizce derslerim şöyle geçiyordu: … (Tipik bir dersinizi anlatın.)" },
        { id: "F1.4", text: "The most difficult thing for me as an English teacher then was …",
          tr: "O dönemde bir İngilizce öğretmeni olarak beni en çok zorlayan şey şuydu: …" },
        { id: "F1.5", text: "When I faced this, I …",
          tr: "Bu zorlukla karşılaştığımda …" },
        { id: "F1.6", text: "When I needed help, I … (If someone helped you, you can write who it was and how.)",
          tr: "Yardıma ihtiyaç duyduğumda … (Size yardım eden biri olduysa, kim olduğunu ve nasıl yardım ettiğini de yazabilirsiniz.)" },
        { id: "F1.7", text: "At that time, I saw myself as a teacher like this: … What I felt in those days was …",
          tr: "O dönemde öğretmen olarak kendimi şöyle görüyordum: … O günlerde hissettiklerim: …" },
        { id: "F1.8", text: "When I look at this photograph again, I …",
          tr: "Bu fotoğrafa yeniden baktığımda …" }
      ]
    },
    {
      id: "F2",
      title: "Frame 2: The middle",
      description: "The same format, with a second photograph from a later period.",
      periods: [["2nd-year teacher", "the end of her first year"], ["7th-year teacher", "around her third to fifth year"], ["25th-year teacher", "a period in the middle of her career that she sees as a turning point"]],
      items: [
        { id: "F2.1", text: "This photograph was taken in … (place, year). It shows … I chose it because …",
          tr: "Bu fotoğraf … (yer, yıl) çekildi. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F2.2", text: "By that time, I saw myself as a teacher like this: …",
          tr: "Bu döneme gelindiğinde öğretmen olarak kendimi şöyle görüyordum: …" },
        { id: "F2.3", text: "Compared with the beginning, my teaching was …",
          tr: "Başlangıçla karşılaştırdığımda, öğretimim …" },
        { id: "F2.4", text: "Something I had stopped doing by then was …, because …",
          tr: "Bu dönemde artık yapmayı bıraktığım bir şey şuydu: … Bunu bırakmıştım, çünkü …" },
        { id: "F2.8", text: "Something I was proud of by then was …",
          tr: "Bu dönemde gurur duyduğum bir şey şuydu: …" },
        { id: "F2.6", text: "What made this period important for me was …",
          tr: "Bu dönemi benim için önemli kılan şey şuydu: …" }
      ]
    },
    {
      id: "F3",
      title: "Frame 3: The present",
      description: "The same format, with a third photograph, about the teacher's work now. Each teacher is sent only her own version of the last sentence.",
      items: [
        { id: "F3.1", text: "This photograph shows my work now. It shows … I chose it because …",
          tr: "Bu fotoğraf şu anki öğretmenliğimi gösteriyor. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F3.2", text: "Compared with my first years, my lessons now are …",
          tr: "İlk yıllarımla karşılaştırdığımda, şimdiki derslerim …" },
        { id: "F3.3", text: "A problem in my teaching that I am still working on is …",
          tr: "Öğretimimde hâlâ üzerinde çalıştığım bir sorun şu: …" },
        { id: "F3.4", text: "Something in my school that limits me is … What I do about it, if anything, is …",
          tr: "Okulumda beni kısıtlayan bir şey şu: … Bu konuda yaptığım bir şey varsa, o da şu: …" },
        { id: "F3.5", text: "When I compare the three photographs, what I realise is …",
          tr: "Üç fotoğrafı karşılaştırdığımda fark ettiğim şey şu: …" },
        { id: "F3.6", text: "2nd-year teacher: When I think about this school and the teacher I am becoming, … / 7th-year and 25th-year teachers: When I think about my first school and the teacher I am now, …",
          tr: "2. yılındaki öğretmen: Bu okulu ve olmaya başladığım öğretmeni düşündüğümde … / 7. ve 25. yılındaki öğretmenler: İlk okulumu ve bugünkü öğretmenliğimi düşündüğümde …" }
      ]
    },
    {
      id: "IA",
      title: "Interview: opening and photographs",
      description: "The design has one online interview per teacher, held after the third frame. These questions come first.",
      items: [
        { group: "Opening", id: "I1", text: "How did you come to be an English teacher? Tell me briefly about your teacher education and practicum.",
          tr: "Nasıl İngilizce öğretmeni oldunuz? Öğretmenlik eğitiminizden ve stajınızdan kısaca söz eder misiniz?" },
        { id: "I2", text: "Tell me the story of your first weeks at your first school. What did you expect, and what did you find?",
          tr: "İlk okulunuzdaki ilk haftalarınızı anlatır mısınız? Ne bekliyordunuz, neyle karşılaştınız?", note: "Self-image; research question 1" },
        { group: "The photographs and texts (for each photograph in turn)", id: "I5", text: "In your text you wrote “[quote]”. Can you tell me more about that? [At most two follow-ups prepared from each frame. Always follow up F3.3.]",
          tr: "Yazdığınız metinde “[alıntı]” demişsiniz. Bunu biraz daha anlatır mısınız? [Her metin için en fazla iki devam sorusu hazırlanır. F3.3 mutlaka sorulur.]" },
        { id: "I4", text: "Think of one lesson or moment from the time of this photograph that you remember well. What happened? What were you thinking and feeling? [Ask for one photograph only: the one whose text says least about events or feelings.] [Optional probes, only if needed: Why do you think you felt that way? How do you think the other people there felt?]",
          tr: "Bu fotoğrafın ait olduğu dönemden iyi hatırladığınız bir ders ya da bir an düşünün. Neler oldu? O sırada neler düşünüp hissettiniz? [Yalnızca bir fotoğraf için sorulur: metninde olaylardan veya duygulardan en az söz edilen fotoğraf.] [Yalnızca gerekirse ek sorular: Sizce neden böyle hissettiniz? Sizce oradaki diğer kişiler ne hissetmiştir?]" }
      ]
    },
    {
      id: "IB",
      title: "Interview: first school, work now and closing",
      description: "The same interview would continue with these questions.",
      items: [
        { group: "The first school", id: "I7", text: "Who helped you learn to teach in your first school? And who or what made it harder? [Probes, only if needed: mentor, colleagues, administrators, parents, students, induction (candidate teacher) programme, seminars or courses.]",
          tr: "İlk okulunuzda öğretmenliği öğrenmenize kimler yardımcı oldu? Peki bunu kimler ya da neler zorlaştırdı? [Gerekirse ipucu olarak: danışman öğretmen, meslektaşlar, yöneticiler, veliler, öğrenciler, adaylık programı, seminer ya da kurslar.]", note: "Significant others; research question 1" },
        { id: "I21", text: "In your first years, how did the people around you see you as a teacher? How did you know? [Then:] Whose view mattered most to you? [Probes, only if needed: students, families, colleagues, administrators.]",
          tr: "İlk yıllarınızda çevrenizdekiler sizi nasıl bir öğretmen olarak görüyordu? Bunu nereden anlıyordunuz? [Ardından:] Sizin için en çok kimin görüşü önemliydi? [Gerekirse ipucu olarak: öğrenciler, veliler, meslektaşlar, yöneticiler.]", note: "Self-image and significant others; research question 1" },
        { id: "I8", text: "When you started, how were things done at the school? Did that fit the way you wanted to teach? What did you do?",
          tr: "Göreve başladığınızda okulda işler nasıl yürüyordu? Bu, sizin öğretmek istediğiniz biçime uyuyor muydu? Siz ne yaptınız?", note: "Task perception and vulnerability; research question 1" },
        { id: "I9", text: "When did you feel like an English teacher in your first school? Were there times when you did not?",
          tr: "İlk okulunuzda kendinizi ne zaman İngilizce öğretmeni gibi hissettiniz? Böyle hissetmediğiniz zamanlar oldu mu?", note: "Specific to language teaching; research question 1" },
        { id: "I18", text: "Which languages were used in your lessons? Can you give an example? [Probe: How did you decide which language to use at that moment?]",
          tr: "Derslerinizde hangi diller konuşuluyordu? Bir örnek verebilir misiniz? [Ek soru: O anda hangi dili kullanacağınıza nasıl karar verdiniz?]", note: "Specific to language teaching; beliefs about teaching; research question 1" },
        { id: "I19", text: "How did you feel about your own English when you started teaching, and how do you feel about it now?",
          tr: "Öğretmenliğe başladığınızda kendi İngilizceniz hakkında neler hissediyordunuz? Şimdi neler hissediyorsunuz?", note: "Specific to language teaching; self-image and self-esteem; research questions 1 and 2" },
        { group: "Her work now", id: "I11", text: "What do you now do in your teaching almost without thinking about it? When did you last change one of these things, and why?",
          tr: "Öğretmenliğinizde artık neredeyse hiç düşünmeden yaptığınız şeyler neler? Bunlardan birini en son ne zaman değiştirdiniz, neden?", note: "Routine and self-esteem; research question 2" },
        { id: "I12", text: "Is there something in your school that you no longer try to change? How did you come to that point?",
          tr: "Okulunuzda artık değiştirmeye çalışmadığınız bir şey var mı? Bu noktaya nasıl geldiniz?", note: "Vulnerability and task perception; research questions 1 and 2" },
        { id: "I13", text: "When something does not work in a lesson, what do you usually think is the reason?",
          tr: "Derste bir şey yolunda gitmediğinde, bunun nedeninin genellikle ne olduğunu düşünürsünüz?", note: "Where she places the cause; vulnerability; research question 2" },
        { group: "Closing", id: "I14", text: "7th-year and 25th-year teachers: Looking back now, what place do your first years in that school have in the teacher you are today? / 2nd-year teacher: What place do your experiences in this school have in the teacher you are today?",
          tr: "7. ve 25. yılındaki öğretmenler: Bugünden geriye baktığınızda, o okuldaki ilk yıllarınızın bugünkü öğretmenliğinizde nasıl bir yeri var? / 2. yılındaki öğretmen: Bu okulda yaşadıklarınızın bugünkü öğretmenliğinizde nasıl bir yeri var?", note: "Research questions 1 and 2" },
        { id: "I22", text: "Has there been a time when you wondered whether to stay at your school, or in teaching? Can you tell me about it?",
          tr: "Okulunuzda ya da öğretmenlikte kalıp kalmamayı düşündüğünüz bir dönem oldu mu? Anlatır mısınız?", note: "Job motivation; research question 2" },
        { id: "I20", text: "When you think about the years ahead, how do you see yourself? [Probes, only if needed: How does that make you feel? And as an English teacher?]",
          tr: "Önümüzdeki yılları düşündüğünüzde kendinizi nasıl görüyorsunuz? [Gerekirse ek sorular: Bu size ne hissettiriyor? Peki İngilizce öğretmeni olarak?]", note: "Future perspective; research question 2" },
        { id: "I15", text: "How did choosing the photographs and writing the texts affect what you remembered? Was there a photograph you wanted to use but did not have, or chose not to send?",
          tr: "Fotoğrafları seçmek ve metinleri yazmak, hatırladıklarınızı nasıl etkiledi? Kullanmak isteyip de elinizde olmayan ya da göndermemeyi seçtiğiniz bir fotoğraf oldu mu?" },
        { id: "I16", text: "Is there anything I did not ask that you would like to add?",
          tr: "Sormadığım ama eklemek istediğiniz bir şey var mı?" }
      ]
    }
  ]
};
