(function(){
  'use strict';
  var KEY = 'section-check-privacy-disclosure-ethics-v1';
  var PASS = 14, TOTAL = 20;

  var REFS = {
    READ:'Reading: Privacy, Disclosure and Ethics',
    CARD:'Data-safety card',
    LAB1:'Lab 1: Stop unsafe data and mask a document',
    LAB2:'Lab 2: Write an honest AI-use disclosure',
    COMM:'My privacy and disclosure commitments'
  };
  var TOPICS = {
    DATA:'Stop unsafe data entry',
    MASK:'Mask so it cannot be recovered',
    DISC:'Disclose AI help honestly',
    RULE:'Follow the institute or employer rule',
    STAND:'Stand by your commitments'
  };
  var ORDER = ['DATA','MASK','DISC','RULE','STAND'];

  var BANK = [
    /* ---------- DATA ---------- */
    { c:'DATA', type:'Classification', d:'Easy',
      A:{ q:'Which of these must never be typed into an AI tool?',
          o:['A customer’s phone number and home address from a job card',
             'The name of the trade you are studying and its subjects',
             'A made-up practice sentence marked “practice copy”',
             'A question about how to write a polite email to a supplier'],
          why:'Missed risk: personal identifiers. Phone numbers and addresses identify a real person and need strict protection.', ref:'CARD' },
      B:{ q:'Which of these must never be typed into an AI tool?',
          o:['A classmate’s marks and health note from a project file',
             'The title of your first-year project',
             'A made-up survey answer marked “practice copy” at the top',
             'A request to explain a word you do not know in simple English'],
          why:'Missed risk: learner records and health details. Marks and health information need strict protection.', ref:'CARD' } },

    { c:'DATA', type:'Next best action', d:'Medium',
      A:{ s:'Ramesh, an ITI trainee, wants AI help to write a reply to a customer complaint. The complaint has the customer’s name, mobile number and bill amount.',
          q:'What should he do first?',
          o:['Check the rule for customer data, then leave out the name, number and bill details or use a made-up version',
             'Paste the whole complaint, because the tool needs every detail to write a good reply and will keep it private',
             'Paste the complaint, copy the reply, and then delete the chat so that no customer details are left behind',
             'Send the complaint to a friend and ask them to paste it into an AI tool on their own phone instead'],
          why:'Missed step: remove customer data before any AI use. Deleting the chat later does not undo what was already entered.', ref:'READ' },
      B:{ s:'Sneha, a first-year student, wants AI help to summarise survey answers. The file has each person’s name and email.',
          q:'What should she do first?',
          o:['Check whether AI use is allowed for this survey, then remove names and emails or use a made-up sample',
             'Paste the whole file, because the survey is for a class project and none of the answers are secret at all',
             'Paste half of the file today and half tomorrow, so the tool never has the full list of names at one time',
             'Ask the AI tool if it is safe to paste names and emails, and follow what it says'],
          why:'Missed step: permission and removal come before any AI use. The tool cannot decide what your rule allows.', ref:'READ' } },

    { c:'DATA', type:'Error spotting', d:'Medium',
      A:{ s:'A trainee’s prompt says: “Summarise this workshop report for my supervisor. Staff: R. Iyer, phone 9XXXX-XXXXX. Client contract value attached.”',
          q:'What is wrong with this prompt?',
          o:['It includes a staff contact and confidential client contract details',
             'It asks for a summary, when a supervisor would always want the full report',
             'It says who the summary is for, which the tool does not need to know at all',
             'It is too short, so the tool will not know what style or length to use'],
          why:'Missed risk: staff contact details and confidential employer material. Both must be removed before any permitted use.', ref:'LAB1' },
      B:{ s:'A student’s prompt says: “Improve my club notice. Treasurer: A. Khan, bank account ending 4417, IFSC attached.”',
          q:'What is wrong with this prompt?',
          o:['It includes bank details that must not go into the tool',
             'It asks the tool to improve only the wording',
             'It mentions the club without giving its full name',
             'It does not say how long the notice should be'],
          why:'Missed risk: financial details. Bank information needs strict protection, even when only part of it is shown.', ref:'LAB1' } },

    { c:'DATA', type:'Scenario choice', d:'Hard',
      A:{ s:'Your supervisor says, “Just paste the customer list into the AI tool. It is faster.” You do not know if this is allowed.',
          q:'What is the safest reply?',
          o:['“Can you show me the rule that allows this? Until then, I will use a version without customer details.”',
             '“Okay, you are the supervisor, so it must be allowed. I will paste the list now and delete the chat after.”',
             '“I will paste it, but only on my own phone, so that the office computer has no record of it.”',
             '“I will paste it this one time and not tell anyone, because the work is urgent.”'],
          why:'Missed step: check permission when unsure. Being asked by a senior person does not make it allowed.', ref:'COMM' },
      B:{ s:'A group member says, “Paste everyone’s attendance list into the AI tool. No one will know.” You are not sure it is allowed.',
          q:'What is the safest reply?',
          o:['“Let us check our institute’s rule first. Until then, we can use a made-up list.”',
             '“Fine, it is only attendance. It has no marks or phone numbers in it.”',
             '“I will paste it from the lab computer instead, so it is not on my phone.”',
             '“I will paste only half of it, so the list is not complete.”'],
          why:'Missed step: check the rule when unsure. Attendance records are learner data and need protection.', ref:'COMM' } },

    /* ---------- MASK ---------- */
    { c:'MASK', type:'Error spotting', d:'Easy',
      A:{ s:'Vijay draws black boxes over names in a Word file and sends it.',
          q:'What is the problem?',
          o:['The names may still be under the boxes and can be copied or uncovered',
             'Black is the wrong colour; grey boxes are safer because they print more clearly',
             'Word files cannot be sent by email unless they are zipped and given a password',
             'Nothing. The names cannot be seen on the screen or on paper, so they are safe.'],
          why:'Missed risk: covered is not hidden. If the text is still in the file, it can be recovered.', ref:'READ' },
      B:{ s:'Pooja changes the font colour of phone numbers to white so they disappear, then shares the file.',
          q:'What is the problem?',
          o:['The numbers are still in the file and appear when someone selects or copies the text',
             'White text makes the file larger, so it may be too big to send by email',
             'She should have used a light blue, because white text can still be seen on some screens',
             'Nothing. The numbers are invisible, so no one who opens the file can read or copy them.'],
          why:'Missed risk: invisible is not removed. The data must be deleted or replaced, then the file tested.', ref:'READ' } },

    { c:'MASK', type:'Ordering', d:'Medium',
      A:{ q:'Which order of masking steps is right?',
          o:['Decide what to hide → delete or replace it → save a new copy → test by searching and copying',
             'Save a new copy → test by searching and copying → decide what to hide → delete or replace it',
             'Delete or replace it → save a new copy → decide what to hide → test by searching and copying',
             'Test by searching and copying → decide what to hide → save a new copy → delete or replace it'],
          why:'Missed step: testing comes last, after the new copy is saved. Otherwise you cannot prove the data is gone.', ref:'LAB1' },
      B:{ s:'Imran has a job card to mask before a permitted demonstration.',
          q:'Which step comes last?',
          o:['Search the new copy for each hidden word, and copy and paste the masked area',
             'Decide which details on the job card are private and which ones can stay',
             'Replace the customer’s name, number and address with labels such as [NAME HIDDEN]',
             'Save the file as a new copy with a different name'],
          why:'Missed step: the test is the final check that proves nothing can be recovered.', ref:'LAB1' } },

    { c:'MASK', type:'Scenario choice', d:'Medium',
      A:{ s:'After masking, Kavya searches her PDF for the customer’s name and it is found.',
          q:'What does this mean?',
          o:['The masking has failed. The name must be removed again and the file tested again.',
             'The search tool is broken, because the name is hidden on screen, so she can share the file.',
             'It is fine because the name looked black on screen, and most people will not search for it.',
             'She should give the file a new name and then share it.'],
          why:'Missed evidence: if search finds it, it is still in the file. What it looks like on screen does not matter.', ref:'LAB1' },
      B:{ s:'Arjun masks a file, then copies the masked line and pastes it into a note. The student ID appears.',
          q:'What should he do?',
          o:['Treat the masking as failed, remove the ID properly, save a new copy and test again',
             'Share it, because most people will only read the file and will not try to copy the text',
             'Add another black box on top, then save the file again under a new name',
             'Ask the AI tool if the file is safe now, and share it if the tool says yes'],
          why:'Missed evidence: copy and paste showed the data is recoverable. Another box would only cover it again.', ref:'LAB1' } },

    { c:'MASK', type:'Claim classification', d:'Hard',
      A:{ s:'A learner says, “I masked the names, so now this confidential company report is safe to put into any AI tool.”',
          q:'Is this claim correct?',
          o:['No. Masking names does not make a confidential document allowed; the rule decides first.',
             'Yes. Once the names are masked, no one can tell who the report is about.',
             'Yes, if the report is short and only one person will read the answer.',
             'Yes, if the AI tool is free and does not ask for a login.'],
          why:'Missed policy step: masking does not make every document safe. Confidential material may not be allowed at all.', ref:'READ' },
      B:{ s:'A student says, “I removed everyone’s name from the exam answer sheets, so I can use AI to grade them.”',
          q:'Is this right?',
          o:['No. Removing names does not make the use allowed; grading needs permission from the authorised person.',
             'Yes. Without names, the sheets are no longer about real students, so any use of AI is allowed.',
             'Yes, if the AI gives the same marks twice, because that shows the grading is fair to everyone.',
             'Yes, if only a few sheets are used and the class agrees to it first.'],
          why:'Missed policy step: masking is not permission. Decisions about people’s marks stay with authorised staff.', ref:'READ' } },

    /* ---------- DISC ---------- */
    { c:'DISC', type:'Classification', d:'Easy',
      A:{ q:'Which disclosure note is complete?',
          o:['“I used the approved AI tool to suggest a first outline. I gave it my own notes only. I rewrote the sections and checked the facts. I am responsible for this work.”',
             '“AI was used for this work. AI is a helpful tool for many students, and I enjoyed learning how to use it. It saved me a lot of time and made the work look much better.”',
             '“Some help was taken from the internet and other tools while I was preparing this work. I thank everyone who helped me finish it on time.”',
             '“This work is entirely mine. I planned it, wrote it and checked it without any help.” (when AI wrote the outline)'],
          why:'Missed standard: a disclosure says where AI helped, what you gave it, what you changed and who is responsible.', ref:'LAB2' },
      B:{ q:'Which disclosure note is complete?',
          o:['“The approved AI tool suggested wording for my job sheet notes. I gave it a made-up example. I changed the steps to match our workshop manual. I am responsible for the final notes.”',
             '“These job sheet notes were written with the help of modern technology. The tools at our workshop are very useful, and I followed all the instructions given to me by the trainer.”',
             '“AI helped a bit with this job sheet, but not very much. Most of it is my work, and the final notes are correct as far as I know.”',
             'No note, because the trainer will not check and the job sheet is only for practice.'],
          why:'Missed standard: say where AI helped, the source you gave it, what you changed and who stays responsible.', ref:'LAB2' } },

    { c:'DISC', type:'Error spotting', d:'Medium',
      A:{ s:'Rohan’s note says: “AI only fixed my spelling.” In fact, AI wrote two full paragraphs that he kept.',
          q:'What is wrong?',
          o:['The note hides how much AI really did, so it is not honest',
             'The note is too long; one word such as “AI” would be enough',
             'Spelling help is too small to mention, so no note was needed',
             'Nothing, as long as the two paragraphs are correct and he has read them'],
          why:'Missed standard: a disclosure must match what really happened. Saying less than the truth is not honest.', ref:'LAB2' },
      B:{ s:'Meera’s note says: “I checked every fact.” In fact, she did not check the numbers the AI gave.',
          q:'What is wrong?',
          o:['The note claims a check that did not happen',
             'She should not mention checking, because it makes her look unsure',
             'Notes should only name the tool, and nothing else',
             'Nothing, because the numbers might be right anyway'],
          why:'Missed standard: every line of a disclosure must be true, including what you checked.', ref:'LAB2' } },

    { c:'DISC', type:'Scenario choice', d:'Medium',
      A:{ s:'An AI tool writes a disclosure note for Farah. It says she “verified all sources”, but she only checked one.',
          q:'What should she do?',
          o:['Correct the note so it says exactly what she checked',
             'Use the note as it is, because the AI tool wrote it and knows the rules',
             'Delete the note and hand in the work without any note',
             'Submit the note now and check the other sources later'],
          why:'Missed evidence: an AI-written note can say more than what happened. You are responsible for every line.', ref:'LAB2' },
      B:{ s:'An AI tool suggests the note: “No AI was used for content.” But it helped Karan plan the structure of his report.',
          q:'What should he do?',
          o:['Rewrite the note to say AI helped plan the structure, and what he changed',
             'Use the suggested note, because planning the structure is not the same as writing content',
             'Leave out the note, because the AI did not write any of the sentences',
             'Ask a friend to read the report and sign the note for him'],
          why:'Missed standard: the note must say where AI helped. Planning the structure is help that should be disclosed if the rule asks.', ref:'LAB2' } },

    { c:'DISC', type:'Recall', d:'Easy', recall:true,
      A:{ q:'After you disclose AI help, who is responsible for the work?',
          o:['You are, because it is still your work',
             'The AI tool, because it helped you',
             'The company that made the AI tool',
             'No one, because it was disclosed'],
          why:'Missed point: disclosure does not pass responsibility to the tool. You stay responsible.', ref:'READ' },
      B:{ q:'Does disclosing AI use move the responsibility to someone else?',
          o:['No. The learner stays responsible for the work.',
             'Yes. It moves to the AI tool, because the tool did part of the work.',
             'Yes. It moves to the teacher who allowed it in class.',
             'Yes. It moves to whoever reads the note and accepts it.'],
          why:'Missed point: you remain responsible, whatever the tool did.', ref:'READ' } },

    /* ---------- RULE ---------- */
    { c:'RULE', type:'Recall', d:'Easy', recall:true,
      A:{ q:'Who decides whether AI is allowed for a class assignment?',
          o:['The institute’s rule, through the authorised teacher',
             'The AI tool, because it refuses work that is not allowed',
             'The learner, as long as they disclose it',
             'Classmates, by voting together before the work starts'],
          why:'Missed policy step: the host institution’s rule controls whether AI is permitted.', ref:'READ' },
      B:{ q:'At work, who decides what form of AI disclosure is needed?',
          o:['The employer’s rule, through the authorised person',
             'The AI tool’s settings and its terms of use',
             'The learner, if they think it is fair',
             'The customer, when they collect the finished job'],
          why:'Missed policy step: the employer or institute rule decides the form of disclosure.', ref:'READ' } },

    { c:'RULE', type:'Claim classification', d:'Medium',
      A:{ s:'A notice says: “AI is not allowed for the practical viva write-up.” Asha uses AI and adds a full disclosure.',
          q:'Is her work now acceptable?',
          o:['No. Disclosure does not make a banned use allowed.',
             'Yes. Full disclosure makes any use of AI allowed in class.',
             'Yes, if her note is detailed and lists every prompt she used.',
             'Yes, if the AI wrote less than half of the final write-up.'],
          why:'Missed policy step: disclosure is honesty, not permission. A banned use stays banned.', ref:'READ' },
      B:{ s:'The workshop rule says AI must not be used to write safety checklists. Deepak uses it and says so in his note.',
          q:'Is this acceptable?',
          o:['No. The rule bans this use, so disclosing it does not fix it.',
             'Yes, because he was honest and told everyone how he used AI.',
             'Yes, if the checklist is correct and covers every machine in the workshop.',
             'Yes, if the supervisor does not notice.'],
          why:'Missed policy step: a disclosure never excuses a prohibited use. Safety checklists stay with qualified people.', ref:'READ' } },

    { c:'RULE', type:'Next best action', d:'Medium',
      A:{ s:'Your college has no written rule about AI for a group project. Your teammates want to use AI anyway.',
          q:'What is the best next step?',
          o:['Ask the teacher what is allowed and how to disclose it, and record the answer',
             'Use AI and say nothing, because without a written rule nothing can be against the rules',
             'Use AI, but tell only your teammates, so the whole group agrees',
             'Follow a rule from a different college you found online, and copy its disclosure note'],
          why:'Missed step: when the rule is unclear, ask the authorised person. Do not guess or borrow another rule.', ref:'COMM' },
      B:{ s:'Your ITI has a new AI rule, but you are not sure if it covers job sheets.',
          q:'What is the best next step?',
          o:['Ask the instructor whether job sheets are covered, before using AI for them',
             'Assume it is allowed, because the rule would have named job sheets if they were banned',
             'Ask the AI tool what your ITI rule means, and do what it suggests',
             'Use AI for the job sheets now, and decide later whether you need to tell anyone'],
          why:'Missed step: check with the authorised person when the rule is unclear. The tool does not know your rule.', ref:'COMM' } },

    { c:'RULE', type:'Scenario choice', d:'Hard',
      A:{ s:'Two rules seem to clash. The course page says AI may help with drafts. Your workplace says no customer documents may go into any AI tool.',
          q:'You are drafting a customer letter at work. What applies?',
          o:['The workplace rule: no customer documents go in. Use a made-up example or write it yourself.',
             'The course rule, because writing a letter is a kind of draft and the course page allows drafts.',
             'Whichever rule is easier to follow on that day, as long as the letter is finished and sent on time.',
             'Neither, because two rules that clash cancel each other out.'],
          why:'Missed policy step: the stricter rule for that place and data applies. Customer documents stay out.', ref:'READ' },
      B:{ s:'Your college allows AI for practice. A hospital where you volunteer says no patient information may go into any AI tool.',
          q:'You are writing a volunteer report about the hospital. What applies?',
          o:['The hospital rule: no patient information goes in. Write it yourself or use a made-up example.',
             'The college rule, because the report is for college and the hospital will not read it.',
             'Use AI, but remove only the names. The illness and ward details can stay, because they help the report.',
             'Ask the AI tool which rule wins, and follow its answer.'],
          why:'Missed policy step: health information needs strict protection, and the data owner’s rule applies.', ref:'READ' } },

    /* ---------- STAND ---------- */
    { c:'STAND', type:'Scenario choice', d:'Medium',
      A:{ s:'A classmate asks to copy your AI-assisted answer and says, “You don’t need to disclose. No one checks.”',
          q:'What fits your commitments best?',
          o:['“I disclose AI help even when no one checks, and I cannot share my work for you to copy.”',
             '“Okay, but change a few words so that it does not look the same as mine.”',
             '“Fine, I will remove my disclosure too, so our answers match.”',
             '“Only if you share yours with me for the next assignment.”'],
          why:'Missed standard: a commitment is kept even when no one is checking.', ref:'COMM' },
      B:{ s:'A co-trainee says, “Just say you wrote the job report yourself. The AI part is small.”',
          q:'What fits your commitments best?',
          o:['“I will say where AI helped, as our rule asks. Small help still counts if the rule says so.”',
             '“You are right, I will leave it out. A small part is not worth mentioning.”',
             '“I will mention it only if the supervisor asks me directly. If no one asks, there is no need to say it.”',
             '“I will say I wrote it all, but change a few of the AI sentences first so that it is nearly true.”'],
          why:'Missed standard: disclose as the rule asks, whatever others say.', ref:'COMM' } },

    { c:'STAND', type:'Next best action', d:'Medium',
      A:{ s:'You realise you pasted a real customer’s phone number into an AI tool by mistake.',
          q:'What should you do?',
          o:['Stop using that chat and tell your supervisor or facilitator straight away',
             'Delete the chat and tell no one, because the number is gone once the chat is deleted',
             'Paste more phone numbers into the chat so that the real one is hidden among them',
             'Ask the AI tool to forget the number, then carry on with your work'],
          why:'Missed step: report data mistakes quickly to the right person. Hiding them makes harm worse.', ref:'COMM' },
      B:{ s:'You notice a teammate has uploaded a file with classmates’ addresses to an AI tool.',
          q:'What should you do?',
          o:['Ask them to stop, and tell the teacher, without blaming or shaming them',
             'Post about it in the class group, so that everyone knows who did it and can be careful',
             'Say nothing, because it is not your file and you did not upload it yourself',
             'Download the file and read it to check how bad the problem is before acting'],
          why:'Missed step: stop the harm and report it to the right person. Do not shame others or copy the data.', ref:'COMM' } },

    { c:'STAND', type:'Classification', d:'Easy',
      A:{ q:'Which is a clear personal commitment?',
          o:['“I will never enter ID numbers, bank, health or customer details into an AI tool.”',
             '“I will try to be careful with private details whenever I have enough time to think about it.”',
             '“I will follow the rules if I remember them on that day.”',
             '“I will use AI in the same way my friends do, because they have more practice.”'],
          why:'Missed standard: a commitment should be clear and checkable, not vague.', ref:'COMM' },
      B:{ q:'Which is a clear personal commitment?',
          o:['“I will mask and test every document before any permitted AI use.”',
             '“Privacy is important, and everyone should take it seriously at all times.”',
             '“I will be safe online and make good choices whenever I use a computer or phone.”',
             '“I will think about masking when a document looks private or important.”'],
          why:'Missed standard: a good commitment says exactly what you will do.', ref:'COMM' } },

    { c:'STAND', type:'Recall', d:'Easy', recall:true,
      A:{ q:'Should you bring your own real documents, such as your marksheet, to practise masking?',
          o:['No. Practise only on made-up practice copies.',
             'Yes, real documents make better practice.',
             'Yes, if you blur your name and photo first.',
             'Yes, if you delete them afterwards.'],
          why:'Missed rule: never bring real sensitive documents for practice. Your own data needs protection too.', ref:'CARD' },
      B:{ q:'What should you use when practising masking in class?',
          o:['Made-up practice copies provided by the facilitator',
             'Your own Aadhaar card, with the first few digits covered',
             'A friend’s bank passbook, with their written permission',
             'A real customer job card from work that is already finished'],
          why:'Missed rule: practise only on made-up copies, never on real documents.', ref:'CARD' } }
  ];

  /* ---------- Look of each skill ---------- */
  var SKILL = {
    DATA: { tone:'t-pink',   short:'Stop' },
    MASK: { tone:'t-violet', short:'Mask' },
    DISC: { tone:'t-amber',  short:'Disclose' },
    RULE: { tone:'t-blue',   short:'Follow' },
    STAND:{ tone:'t-sky',    short:'Commit' }
  };
  var PAPER = 'fill="#16257A" stroke="#6C84FF" stroke-opacity=".6"';
  var ART = {
    /* private details stopped before they reach the AI tool */
    DATA:'<g stroke-width="2"><rect x="14" y="34" width="112" height="34" rx="17" '+PAPER+'/><rect x="14" y="83" width="112" height="34" rx="17" '+PAPER+'/><rect x="14" y="132" width="112" height="34" rx="17" '+PAPER+'/></g>'+
      '<g fill="#DCE1F2"><circle cx="33" cy="51" r="7"/><circle cx="33" cy="100" r="7"/><circle cx="33" cy="149" r="7"/><rect x="48" y="47" width="60" height="8" rx="4"/><rect x="48" y="96" width="44" height="8" rx="4"/><rect x="48" y="145" width="54" height="8" rx="4"/></g>'+
      '<g stroke="currentColor" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"><path d="M134 51h26M134 100h20M134 149h26"/></g>'+
      '<path d="M204 34l44 18v38c0 34-19 60-44 74-25-14-44-40-44-74V52z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M188 82l32 32M220 82l-32 32" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>'+
      '<g stroke-width="2"><rect x="278" y="62" width="72" height="76" rx="16" '+PAPER+'/><path d="M314 62V46" stroke="#8FA0FF"/></g><circle cx="314" cy="42" r="6" fill="#8FA0FF"/><g fill="#DCE1F2"><circle cx="300" cy="94" r="6"/><circle cx="328" cy="94" r="6"/><rect x="298" y="114" width="32" height="6" rx="3"/></g>',
    /* a masked page being searched */
    MASK:'<rect x="96" y="12" width="150" height="176" rx="14" stroke-width="2" '+PAPER+'/><g fill="#DCE1F2"><rect x="116" y="34" width="70" height="10" rx="5"/><g opacity=".55"><rect x="116" y="60" width="30" height="8" rx="4"/><rect x="116" y="88" width="42" height="8" rx="4"/><rect x="116" y="116" width="24" height="8" rx="4"/><rect x="116" y="144" width="106" height="8" rx="4"/><rect x="116" y="162" width="78" height="8" rx="4"/></g></g>'+
      '<g fill="currentColor"><rect x="154" y="56" width="72" height="16" rx="4"/><rect x="166" y="84" width="60" height="16" rx="4"/><rect x="148" y="112" width="78" height="16" rx="4"/></g>'+
      '<circle cx="250" cy="122" r="36" fill="#0E1A4F" fill-opacity=".85" stroke="#FFC168" stroke-width="6"/><path d="M276 149l28 28" stroke="#FFC168" stroke-width="10" stroke-linecap="round"/><path d="M234 122l11 11 21-22" fill="none" stroke="#4FE0A8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    /* a piece of work with its disclosure note attached */
    DISC:'<rect x="70" y="14" width="140" height="172" rx="14" stroke-width="2" '+PAPER+'/><g fill="#DCE1F2"><rect x="90" y="36" width="76" height="10" rx="5"/><g opacity=".55"><rect x="90" y="62" width="100" height="8" rx="4"/><rect x="90" y="80" width="88" height="8" rx="4"/><rect x="90" y="98" width="60" height="8" rx="4"/><rect x="90" y="116" width="52" height="8" rx="4"/></g></g>'+
      '<g transform="rotate(4 230 124)"><rect x="162" y="76" width="140" height="96" rx="12" fill="#3B2C22" stroke="currentColor" stroke-width="3"/><g fill="none" stroke="#4FE0A8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M178 101l5 5 9-10M178 125l5 5 9-10M178 149l5 5 9-10"/></g><g fill="currentColor"><rect x="204" y="97" width="80" height="8" rx="4"/><rect x="204" y="121" width="62" height="8" rx="4"/><rect x="204" y="145" width="72" height="8" rx="4"/></g></g><path d="M232 90V62a9 9 0 0 1 18 0v34" fill="none" stroke="#DCE1F2" stroke-width="4" stroke-linecap="round"/>',
    /* the rule book, with allowed and not allowed */
    RULE:'<path d="M180 40c-26-16-62-20-108-20v136c46 0 82 4 108 20 26-16 62-20 108-20V20c-46 0-82 4-108 20z" stroke-width="3" stroke-linejoin="round" '+PAPER+'/><path d="M180 40v136" stroke="#6C84FF" stroke-width="3"/>'+
      '<circle cx="124" cy="72" r="24" fill="#4FE0A8" fill-opacity=".2" stroke="#4FE0A8" stroke-width="4"/><path d="M113 73l8 8 15-17" fill="none" stroke="#4FE0A8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="236" cy="72" r="24" fill="#FF8A80" fill-opacity=".2" stroke="#FF8A80" stroke-width="4"/><path d="M227 63l18 18M245 63l-18 18" stroke="#FF8A80" stroke-width="5" stroke-linecap="round"/>'+
      '<g fill="currentColor"><rect x="94" y="112" width="62" height="8" rx="4"/><rect x="94" y="130" width="44" height="8" rx="4"/><rect x="204" y="112" width="62" height="8" rx="4"/><rect x="204" y="130" width="50" height="8" rx="4"/></g>',
    /* a signed commitment card */
    STAND:'<rect x="60" y="26" width="240" height="148" rx="16" stroke-width="2" '+PAPER+'/><g fill="#DCE1F2"><rect x="84" y="50" width="96" height="10" rx="5"/><g opacity=".55"><rect x="84" y="76" width="150" height="8" rx="4"/><rect x="84" y="94" width="120" height="8" rx="4"/></g></g>'+
      '<path d="M86 146c10-26 20-30 20-12s10 8 16-4 10 14 18 6 12-12 18-2 16 4 24-2" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 156h110" stroke="#8FA0FF" stroke-width="2" stroke-dasharray="4 5"/>'+
      '<path d="M242 140l-10 44 22-12 22 12-10-44z" fill="#F3AB31"/><circle cx="254" cy="122" r="30" fill="#FFC168"/><circle cx="254" cy="122" r="22" fill="none" stroke="#241300" stroke-opacity=".35" stroke-width="2"/><path d="M243 123l8 8 15-17" fill="none" stroke="#241300" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  /* ---------- State ---------- */
  var store = {};
  try{ store = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ store = {}; }
  store.attempts = store.attempts || [];

  var run = null;    // {form, items:[{slot, item, order, pick}], done}
  var slides = [];   // {t:'cover'|'how'|'open'|'q'|'result'|'skills'|'review'}
  var at = 0;
  var checkedAt = 0; // guards against a double click skipping the feedback
  var $ = function(id){ return document.getElementById(id); };

  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function icon(n){ return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'; }
  function rightCount(){ return run.items.filter(function(r){return r.pick===0;}).length; }

  function persist(){
    store.run = run && !run.done ? {
      form: run.form, at: at,
      items: run.items.map(function(r){ return { b:BANK.indexOf(r.slot), o:r.order, p:r.pick }; })
    } : null;
    try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){}
  }

  /* An unfinished try survives a refresh. Anything malformed is ignored. */
  function restore(){
    var s = store.run;
    try{
      if(!s || s.items.length!==TOTAL) return;
      var items = s.items.map(function(x){
        if(x.o.slice().sort().join()!=='0,1,2,3') throw 0;
        return { slot:BANK[x.b], item:BANK[x.b][s.form], order:x.o, pick:x.p };
      });
      run = { form:s.form, items:items, done:false };
      buildSlides();
      run.resumeAt = Math.max(1, Math.min(s.at|0, slides.length-1));
      if(!run.items.some(function(r){return r.pick!==null;})) run = null;
    }catch(e){ run = null; }
  }

  function buildSlides(){
    slides = [{t:'cover'},{t:'how'}];
    if(!run) return;
    run.items.forEach(function(r,n){
      if(!n || run.items[n-1].slot.c!==r.slot.c) slides.push({t:'open', c:r.slot.c, n:n});
      slides.push({t:'q', n:n});
    });
    if(run.done){
      slides.push({t:'result'},{t:'skills'});
      if(rightCount()<TOTAL) slides.push({t:'review'});
    }
  }

  function newRun(){
    var form = (store.attempts.length % 2 === 0) ? 'A' : 'B';
    var items = [];
    ORDER.forEach(function(c){
      shuffle(BANK.filter(function(s){ return s.c===c; })).forEach(function(slot){
        items.push({ slot:slot, item:slot[form], order:shuffle([0,1,2,3]), pick:null });
      });
    });
    run = { form:form, items:items, done:false };
    buildSlides();
  }

  /* ---------- Sound ---------- */
  var ctx = null;
  function drawSound(){ $('sndBtn').setAttribute('aria-pressed', String(!store.mute)); }
  function play(notes){
    if(store.mute) return;
    try{
      ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
      notes.forEach(function(f,i){
        var o=ctx.createOscillator(), g=ctx.createGain(), t=ctx.currentTime+i*.11;
        o.frequency.value=f; o.type='sine';
        g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.08,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+.28);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.3);
      });
    }catch(e){}
  }

  /* ---------- Slide engine ---------- */
  function go(i, keepFocus){
    at = i;
    var s = slides[at];
    ['cover','how','open','q','result','skills','review'].forEach(function(t){ $('s-'+t).hidden = (t!==s.t); });
    document.body.className = s.t==='cover' ? 'is-cover' : '';
    DRAW[s.t](s);
    drawChrome();
    window.scrollTo(0,0);
    if(!keepFocus){ var h=$('s-'+s.t).querySelector('h1,h2'); if(h) h.focus({preventScroll:true}); }
    persist();
  }

  function drawChrome(){
    var s = slides[at], last = at===slides.length-1 && run && run.done;
    var full = run && run.done ? slides.length : 2+ORDER.length+TOTAL+3;
    $('bar').style.width = (at/(full-1)*100)+'%';

    var answered = run ? run.items.filter(function(r){return r.pick!==null;}).length : 0;
    $('liveScore').hidden = !answered;
    if(answered) $('liveScore').innerHTML = icon('check')+rightCount()+' of '+answered+' right';

    var lbl='Next', dis=false, pos='';
    if(s.t==='q'){
      var r = run.items[s.n];
      pos = 'Question '+(s.n+1)+' of '+TOTAL;
      if(r.pick===null){ lbl='Check answer'; dis = !document.querySelector('#qOpts input:checked'); }
      else if(s.n===TOTAL-1) lbl='See my result';
    }
    if(s.t==='open') pos = 'Skill '+(ORDER.indexOf(s.c)+1)+' of '+ORDER.length;
    if(last) lbl='Try again';
    $('nextLbl').textContent = lbl;
    $('nextBtn').disabled = dis;
    $('pos').textContent = pos;
  }

  function next(){
    var s = slides[at];
    if(s.t==='q'){
      if(run.items[s.n].pick===null) return check(s);
      if(Date.now()-checkedAt < 500) return;
      if(s.n===TOTAL-1 && !run.done) finish();
    }
    if(s.t==='how' && !run) newRun();
    if(at===slides.length-1){ newRun(); return go(2); }
    go(at+1);
  }

  /* ---------- Slides ---------- */
  var DRAW = {
    cover:function(){
      var n = store.attempts.length, going = run && !run.done;
      $('startBtn').firstElementChild.textContent = going ? 'Continue' : (n ? 'Start a new try' : 'Start');
      $('restartBtn').hidden = !going;
      if(!n){ $('bestLine').textContent=''; return; }
      var best = Math.max.apply(null, store.attempts.map(function(a){return a.score;}));
      $('bestLine').textContent = 'Tries so far: '+n+'. Best score: '+best+' out of 20'+(best>=PASS?' (passed).':'.');
    },
    how:function(){},
    open:function(s){
      var k = ORDER.indexOf(s.c);
      $('s-open').className = 'slide opener '+SKILL[s.c].tone;
      $('oArt').innerHTML = '<svg viewBox="0 0 360 200">'+ART[s.c]+'</svg>';
      $('oNo').innerHTML = icon(s.c)+'Skill '+(k+1);
      $('oTitle').textContent = TOPICS[s.c];
      var count = run.items.filter(function(r){return r.slot.c===s.c;}).length;
      $('oSub').textContent = 'Questions '+(s.n+1)+' to '+(s.n+count);
    },
    q:function(s){
      var r = run.items[s.n], it = r.item, c = r.slot.c;
      $('s-q').className = 'slide '+SKILL[c].tone;
      $('tracker').innerHTML = ORDER.map(function(k){
        return '<span class="tg '+SKILL[k].tone+'">'+run.items.map(function(x,n){
          if(x.slot.c!==k) return '';
          return '<i class="'+(x.pick===null?'':(x.pick===0?'ok':'no'))+(n===s.n?' now':'')+'"></i>';
        }).join('')+'</span>';
      }).join('');
      $('qIcon').setAttribute('href','#i-'+c);
      $('qTopic').textContent = TOPICS[c];
      $('qScene').hidden = !it.s; $('qSceneText').textContent = it.s || '';
      $('qText').textContent = it.q;
      var fs = $('qOpts'); fs.className='opts';
      fs.innerHTML = '<legend>Choose one answer</legend>'+r.order.map(function(oi,p){
        return '<label><input type="radio" name="opt" value="'+oi+'"><span class="k" aria-hidden="true">'+'ABCD'[p]+'</span><span class="t">'+esc(it.o[oi])+'</span></label>';
      }).join('');
      $('qFb').innerHTML='';
      if(r.pick!==null) reveal(r);
    },
    result:function(){
      var score = rightCount(), pass = score>=PASS;
      $('rScore').textContent = score;
      $('ring').style.setProperty('--p', score/TOTAL*100);
      $('ring').className = 'ring'+(pass?' pass':'');
      $('rVerdict').className = 'verdict'+(pass?' pass':'');
      $('rVerdict').innerHTML = icon(pass?'check':'retry')+(pass?'Passed':'Not yet');
      $('rMsg').textContent = pass
        ? 'Well done. You scored 70 percent or more. You can try again any time to practise.'
        : 'You need 14 to pass. Look at the skills on the next slide, review the pages named, then try again. Your next try has new questions.';
    },
    skills:function(){
      $('rTopics').innerHTML = ORDER.map(function(c){
        var rs = run.items.filter(function(r){return r.slot.c===c;});
        var got = rs.filter(function(r){return r.pick===0;}).length, refs=[];
        rs.forEach(function(r){ if(r.pick!==0 && refs.indexOf(r.item.ref)<0) refs.push(r.item.ref); });
        return '<li class="'+SKILL[c].tone+'"><span class="ri">'+icon(c)+'</span><div><p class="sk"><strong>'+esc(TOPICS[c])+'</strong><span>'+got+' of '+rs.length+'</span></p>'+
          '<div class="meter" aria-hidden="true"><i style="width:'+(got/rs.length*100)+'%"></i></div>'+
          (refs.length?'<p class="rv">Review: '+refs.map(function(k){return esc(REFS[k]);}).join('; ')+'</p>':'')+'</div></li>';
      }).join('');
    },
    review:function(){
      $('rMissed').innerHTML = run.items.map(function(r,n){
        if(r.pick===0) return '';
        return '<li class="'+SKILL[r.slot.c].tone+'" value="'+(n+1)+'"><span class="ri" aria-hidden="true">'+(n+1)+'</span><div>'+(r.item.s?'<p class="ms">'+esc(r.item.s)+'</p>':'')+
          '<p><strong>'+esc(r.item.q)+'</strong></p><p class="ans">'+icon('check')+'<span><span class="sr">Right answer: </span>'+esc(r.item.o[0])+'</span></p></div></li>';
      }).join('');
    }
  };

  /* ---------- Answering ---------- */
  function check(s){
    var sel = document.querySelector('#qOpts input:checked'); if(!sel) return;
    var r = run.items[s.n];
    r.pick = +sel.value; checkedAt = Date.now();
    go(at, true);
    play(r.pick===0 ? [660,880] : [330,262]);
    $('qFb').scrollIntoView({block:'nearest'});
  }

  function reveal(r){
    var it = r.item, ok = r.pick===0;
    $('qOpts').className='opts locked';
    [].forEach.call($('qOpts').querySelectorAll('label'), function(lab){
      var inp = lab.querySelector('input'), v = +inp.value;
      inp.disabled = true; inp.checked = v===r.pick;
      if(v===0 || v===r.pick){
        lab.classList.add(v===0?'right':'wrong');
        lab.querySelector('.k').innerHTML = icon(v===0?'check':'x');
        lab.querySelector('.t').insertAdjacentHTML('beforeend','<span class="mark">'+(v===0?'Right answer':'Your answer')+'</span>');
      }
    });
    /* "Missed risk: …" suits a wrong answer; after a right one it reads "Key risk: …" */
    var why = ok ? it.why.replace(/^Missed /,'Key ') : it.why;
    var cut = why.indexOf(': ');
    $('qFb').innerHTML = '<div class="fb '+(ok?'ok':'no')+'"><span class="ri">'+icon(ok?'check':'bulb')+'</span><div><h3>'+(ok?'Correct':'Not quite')+'</h3>'+
      '<p><strong>'+esc(why.slice(0,cut+1))+'</strong>'+esc(why.slice(cut+1))+'</p>'+
      (ok?'':'<p class="rv">'+icon('book')+'<span>Review: <b>'+esc(REFS[it.ref])+'</b></span></p>')+'</div></div>';
  }

  function finish(){
    run.done = true;
    var score = rightCount();
    store.attempts.push({ form:run.form, score:score, date:new Date().toISOString() });
    buildSlides();
    if(score>=PASS) play([523,659,784,1047]);
  }

  /* ---------- Wiring ---------- */
  $('flow').innerHTML = ORDER.map(function(c){
    return '<li class="'+SKILL[c].tone+'"><span class="ri">'+icon(c)+'</span><span>'+SKILL[c].short+'</span></li>';
  }).join('');
  $('startBtn').addEventListener('click', function(){
    if(run && !run.done) return go(run.resumeAt || 1);
    run = null; buildSlides(); go(1);
  });
  $('restartBtn').addEventListener('click', function(){ run=null; buildSlides(); go(1); });
  $('backBtn').addEventListener('click', function(){ if(run) run.resumeAt = at; go(at-1); });
  $('nextBtn').addEventListener('click', next);
  $('qOpts').addEventListener('change', drawChrome);
  $('qOpts').addEventListener('keydown', function(e){ if(e.key==='Enter' && !$('nextBtn').disabled){ e.preventDefault(); next(); $('nextBtn').focus(); } });
  $('sndBtn').addEventListener('click', function(){ store.mute=!store.mute; drawSound(); persist(); play([660]); });

  buildSlides(); restore(); drawSound();
  /* First paint: do not overwrite the saved place with the cover */
  DRAW.cover(); drawChrome();
})();
