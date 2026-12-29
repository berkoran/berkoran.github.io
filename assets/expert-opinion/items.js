/* Everything the reviewers read is in this file. Edit it here; the form rebuilds itself.
   Each item: id (keep it unique and stable), text, and optionally
     tr    the Turkish wording, shown under the English
     note  what the item is meant to reach
   Each section is one step of the form. "periods" lists the time each teacher writes about.
   Change "version" whenever the wording changes, so that each answer is tied to what was reviewed. */
window.EXPERT_FORM = {
  version: "v18, Turkish draft 2",

  /* Reviews are e-mailed through Web3Forms with the same key as the contact page. */
  accessKey: "8c461ca6-ab9f-4d23-accd-fcb7efe24e05",
  contactEmail: "boran@bartin.edu.tr",

  intro: [
    "Thank you for giving your opinion on these 37 items. For each one, choose Keep, Revise or Drop. If you choose Revise or Drop, please add a short reason.",
    "Each item is shown in English and Turkish. The teachers will read only the Turkish, so please judge that wording too, and say so if the two versions do not mean the same thing.",
    "This is a learning exercise. The study is hypothetical, its participants and data are not real, and it is being written to practise qualitative research. Your opinion is real, and it will be reported separately from the hypothetical data.",
    "Your answers are saved in this browser as you go, so you can stop and come back on the same device."
  ],

  about: {
    title: "About the study",
    paragraphs: [
      "The study asks how three teachers of English as a foreign language, in their 2nd, 7th and 25th years, narrate their professional development. All three began teaching in schools serving disadvantaged communities in Türkiye.",
      "Each teacher fills in a short background form, then completes three photo-narrative frames, one at a time by e-mail. In each frame they choose a photograph and complete sentence starters about it. One online interview follows. Everything is conducted in Turkish.",
      "The framework is Vonk's (1995) three dimensions of novice teacher development: personal, knowledge and skills, and ecological (the school environment). Tsui's (2003, 2009) work on expertise informs the third question."
    ],
    questions: [
      "How do three EFL teachers at different career stages narrate their professional development in the personal, knowledge and skills, and ecological dimensions during their novice years in disadvantaged schools?",
      "How, in their accounts, did the conditions of these schools and communities enable or constrain their professional learning and development as English language teachers?",
      "How do the teachers relate to the problems and constraints of their work at their current career stage, and how do their accounts of the novice years differ across career stages?"
    ]
  },

  sections: [
    {
      id: "F1",
      title: "Frame 1: The beginning",
      description: "Teachers complete these sentences about one photograph. They see them as one connected paragraph, in this order.",
      periods: [["2nd-year teacher", "her first weeks at this school"], ["7th-year teacher", "her first year"], ["25th-year teacher", "her first years in her first school"]],
      items: [
        { id: "F1.1", text: "This photograph was taken in … It shows … I chose it because …",
          tr: "Bu fotoğraf … çekildi. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F1.2", text: "At that time, the school where I worked was … and my students were …",
          tr: "O dönemde çalıştığım okul … Öğrencilerim ise …" },
        { id: "F1.3", text: "My teaching at that time was … (describe how you taught and what you thought good English teaching was)",
          tr: "O dönemde derslerimi … işliyordum. (Nasıl öğrettiğinizi ve o zaman iyi bir İngilizce öğretiminin nasıl olması gerektiğini düşündüğünüzü anlatın.)" },
        { id: "F1.4", text: "The most difficult thing for me as an English teacher then was …",
          tr: "O dönemde bir İngilizce öğretmeni olarak beni en çok zorlayan şey şuydu: …" },
        { id: "F1.5", text: "When I faced this, I …",
          tr: "Bu zorlukla karşılaştığımda …" },
        { id: "F1.6", text: "The person who helped me most was …, because …",
          tr: "Bana en çok yardımcı olan kişi … oldu, çünkü …" },
        { id: "F1.7", text: "At that time, I felt …",
          tr: "O dönemde kendimi … hissediyordum." },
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
        { id: "F2.1", text: "This photograph was taken in … It shows … I chose it because …",
          tr: "Bu fotoğraf … çekildi. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F2.2", text: "By that time, my school and my students …",
          tr: "Bu döneme gelindiğinde okulum ve öğrencilerim …" },
        { id: "F2.3", text: "Compared with the beginning, the biggest differences in my teaching were …",
          tr: "Başlangıçla karşılaştırdığımda, öğretimimdeki en büyük farklar şunlardı: …" },
        { id: "F2.4", text: "Something I had stopped doing by then was …, because …",
          tr: "Bu dönemde artık yapmayı bıraktığım bir şey şuydu: … Bunu bırakmıştım, çünkü …" },
        { id: "F2.5", text: "A problem I was still working on was …",
          tr: "Hâlâ üzerinde çalıştığım bir sorun şuydu: …" },
        { id: "F2.6", text: "What made this period important for me was …",
          tr: "Bu dönemi benim için önemli kılan şey şuydu: …" },
        { id: "F2.7", text: "When I look at this photograph again, I …",
          tr: "Bu fotoğrafa yeniden baktığımda …" }
      ]
    },
    {
      id: "F3",
      title: "Frame 3: The present",
      description: "The same format, with a third photograph. All three teachers write about their work now.",
      items: [
        { id: "F3.1", text: "This photograph shows my work now. It shows … I chose it because …",
          tr: "Bu fotoğraf şu anki işimi gösteriyor. Fotoğrafta … görülüyor. Bu fotoğrafı seçtim, çünkü …" },
        { id: "F3.2", text: "Something I do now as a teacher that I did not do at the beginning is …",
          tr: "Bugün bir öğretmen olarak yaptığım ama başlangıçta yapmadığım bir şey şu: …" },
        { id: "F3.3", text: "A problem in my teaching that I am still working on is …",
          tr: "Öğretimimde hâlâ üzerinde çalıştığım bir sorun şu: …" },
        { id: "F3.4", text: "Something in my school that I see as a limitation is …, and what I do about it is …",
          tr: "Okulumda bir sınırlılık olarak gördüğüm bir şey şu: … Bu konuda yaptığım şey ise şu: …" },
        { id: "F3.5", text: "When I compare the three photographs, what I realise is …",
          tr: "Üç fotoğrafı karşılaştırdığımda fark ettiğim şey şu: …" },
        { id: "F3.6", text: "2nd-year teacher: I think this school is making me a teacher who … / 7th-year and 25th-year teachers: My first years in a school like that made me a teacher who …",
          tr: "2. yılındaki öğretmen: Bence bu okul beni … bir öğretmen yapıyor. / 7. ve 25. yılındaki öğretmenler: Böyle bir okulda geçirdiğim ilk yıllar beni … bir öğretmen yaptı." }
      ]
    },
    {
      id: "IA",
      title: "Interview: opening and photographs",
      description: "Each teacher has one online interview after returning the third frame. These questions come first.",
      items: [
        { group: "Opening", id: "I1", text: "How did you come to be an English teacher? Tell me briefly about your teacher education and practicum.",
          tr: "İngilizce öğretmeni olmaya nasıl karar verdiniz, bu mesleğe nasıl geldiniz? Öğretmenlik eğitiminizden ve stajınızdan kısaca söz eder misiniz?" },
        { id: "I2", text: "Tell me the story of your first weeks at your first school. What did you expect, and what did you find?",
          tr: "İlk okulunuzdaki ilk haftalarınızı anlatır mısınız? Ne bekliyordunuz, neyle karşılaştınız?", note: "Ecological dimension; research question 2" },
        { group: "The photographs and frames (asked for each photograph in turn)", id: "I3", text: "Can you tell me more about this photograph? When and where was it taken, and why did you choose it?",
          tr: "Bu fotoğraf hakkında biraz daha bilgi verir misiniz? Ne zaman ve nerede çekildi, neden bu fotoğrafı seçtiniz?" },
        { id: "I4", text: "Think back to the time this photograph was taken. What was happening in your teaching then? What were you thinking and feeling?",
          tr: "Bu fotoğrafın çekildiği zamanı düşünün. O sırada öğretmenliğinizde neler oluyordu? Neler düşünüyor, neler hissediyordunuz?" },
        { id: "I5", text: "In your frame you wrote “[quote from the frame]”. Can you tell me more about that? [Two to four follow-ups prepared from each frame.]",
          tr: "Çerçevede “[çerçeveden alıntı]” yazmışsınız. Bunu biraz daha anlatır mısınız? [Her çerçeve için iki ila dört devam sorusu hazırlanır.]" },
        { id: "I6", text: "When you look at this photograph now, how do you see that period?",
          tr: "Şimdi bu fotoğrafa baktığınızda o dönemi nasıl görüyorsunuz?" }
      ]
    },
    {
      id: "IB",
      title: "Interview: school, problems and closing",
      description: "The same interview continues with these questions.",
      items: [
        { group: "The school and community", id: "I7", text: "Who helped you learn to teach there, and who made it harder? Think of your mentor, colleagues, administrators, parents and students.",
          tr: "Orada öğretmenliği öğrenmenize kimler yardımcı oldu, kimler bunu zorlaştırdı? Danışman öğretmeninizi, meslektaşlarınızı, yöneticileri, velileri ve öğrencileri düşünün.", note: "Ecological dimension; research question 2" },
        { id: "I8", text: "When you started, how did the way things were done at the school compare with how you wanted to teach? What did you do?",
          tr: "Göreve başladığınızda okuldaki işleyiş, sizin öğretmek istediğiniz biçimle ne kadar örtüşüyordu? Siz ne yaptınız?", note: "Ecological dimension; adapting to the school culture" },
        { id: "I9", text: "What was it like to teach English to these students? How did you decide when to use English and when to use Turkish or other languages?",
          tr: "Bu öğrencilere İngilizce öğretmek nasıl bir deneyimdi? Ne zaman İngilizce, ne zaman Türkçe veya başka diller kullanacağınıza nasıl karar veriyordunuz?", note: "Specific to language teaching" },
        { group: "Relating to problems and constraints", id: "I10", text: "Think of a problem in your teaching that you keep working on. How do you deal with it? (7th-year and 25th-year teachers only: How has your way of dealing with it changed over the years?)",
          tr: "Öğretiminizde üzerinde çalışmaya devam ettiğiniz bir sorunu düşünün. Bu sorunla nasıl başa çıkıyorsunuz? (Yalnızca 7. ve 25. yılındaki öğretmenlere: Bu sorunla başa çıkma biçiminiz yıllar içinde nasıl değişti?)" },
        { id: "I11", text: "Which parts of your teaching have become routine? Do you ever question them? Can you give an example?",
          tr: "Öğretiminizin hangi yönleri rutin hâline geldi? Bunları sorguladığınız olur mu? Bir örnek verebilir misiniz?", note: "Reinvestment and “problematising the unproblematic” (Tsui)" },
        { id: "I12", text: "Is there a constraint in your school that you have found a way to work with or around? Is there one you have come to accept?",
          tr: "Okulunuzda, içinde çalışmanın veya aşmanın bir yolunu bulduğunuz bir kısıtlama var mı? Zamanla kabullendiğiniz bir kısıtlama var mı?", note: "“Situated possibilities” (Tsui)" },
        { id: "I13", text: "When something does not work in a lesson, what do you usually think is the reason?",
          tr: "Derste bir şey yolunda gitmediğinde, bunun nedeninin genellikle ne olduğunu düşünürsünüz?", note: "Attribution of difficulty" },
        { group: "Closing", id: "I14", text: "7th-year and 25th-year teachers: Looking back now, what did your first years in that school make of you as a teacher? / 2nd-year teacher: What do you think your first years in this school are making of you as a teacher?",
          tr: "7. ve 25. yılındaki öğretmenler: Bugünden geriye baktığınızda, o okuldaki ilk yıllarınız sizi nasıl bir öğretmen yaptı? / 2. yılındaki öğretmen: Bu okuldaki ilk yıllarınızın sizi nasıl bir öğretmen yaptığını düşünüyorsunuz?" },
        { id: "I15", text: "How did choosing the photographs and completing the frames affect what you remembered or how you see your work? Was there a photograph you wanted to use but did not have, or chose not to send?",
          tr: "Fotoğrafları seçmek ve çerçeveleri tamamlamak, hatırladıklarınızı veya işinize bakışınızı nasıl etkiledi? Kullanmak isteyip de elinizde olmayan veya göndermemeyi tercih ettiğiniz bir fotoğraf var mıydı?" },
        { id: "I16", text: "Is there anything I did not ask that you would like to add?",
          tr: "Sormadığım ama eklemek istediğiniz bir şey var mı?" }
      ]
    }
  ]
};
