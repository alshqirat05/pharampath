import type { TrainingGuideData } from '@/types/trainingGuide';

export const TRAINING_GUIDE: TrainingGuideData = {
  header: {
    title: 'PHARMACY STUDENT TRAINING',
    pillars: ['READINESS', 'ROUTINE', 'SKILLS', 'SAFE PRACTICE'],
    goal: 'The goal: Build a strong foundation, train consistently, and make every shift count.',
  },
  sections: {
    whenToStart: {
      id: 'when-to-start',
      number: '01',
      title: 'When Should I Start?',
      paragraphs: [
        'The recommended academic foundation before beginning full practical training is to complete Pharmacology I, Pharmacology II, and Pharmacology III. These courses should ideally be completed before starting full practical training because they provide essential knowledge for understanding medicines and their use.',
        'Therapeutics I and Therapeutics II are also highly preferred. They strengthen your understanding of disease management and treatment selection, helping you connect pharmacological knowledge with patient care.',
      ],
      note: {
        label: 'Important curriculum note:',
        text: 'Course sequencing may mean that Therapeutics I and II are not completed before training starts. Although these courses are strongly recommended, not having completed them should not automatically prevent supervised introductory exposure.',
      },
    },
    startEarlier: {
      id: 'start-earlier',
      number: '02',
      title: 'Can I Start Earlier?',
      paragraphs: [
        'Yes. Introductory exposure can begin earlier under the supervision of a licensed pharmacist. Before starting early exposure, learn about common over-the-counter (OTC) medicines, their generic and brand names, basic dosage forms, and the main medicines used for common chronic diseases.',
        'Early exposure should be appropriate to your level of knowledge and should always take place under supervision. It is an opportunity to become familiar with the pharmacy environment and common medicines, not to work independently.',
      ],
    },
    knowledgeCheckpoint: {
      id: 'knowledge-checkpoint',
      number: '03',
      title: 'Your Knowledge Checkpoint',
      intro: 'Before trying to apply your knowledge in practice, make sure you understand the following areas.',
      items: [
        {
          label: 'OTC medicines:',
          text: 'Become familiar with common options used for pain, fever, allergies, colds, cough, and simple gastrointestinal complaints. You should also learn to recognize red flags and situations that require referral to the pharmacist or another healthcare professional.',
        },
        {
          label: 'Medicines used for chronic diseases:',
          text: 'Know common medicines used to manage hypertension, diabetes, asthma, dyslipidemia, and hypothyroidism. Focus on recognizing the medicines and understanding their general purpose.',
        },
        {
          label: 'Medication basics:',
          text: 'Learn generic and brand names, drug classes, indications, dosage forms, routes of administration, and usual administration instructions.',
        },
        {
          label: 'Drug–drug interactions:',
          text: 'Understand that one medicine may change another medicine’s effect, concentration, or safety. When a patient uses more than one medicine, potential interactions should be checked rather than assumed to be safe.',
        },
        {
          label: 'Food–drug interactions:',
          text: 'Food may change a medicine’s absorption, effect, or safety. Learn to check whether a medicine should be taken with food, without food, or with particular dietary precautions.',
        },
        {
          label: 'Drink–drug interactions:',
          text: 'Some beverages, including grapefruit juice and alcohol, interact with certain medicines. Ask about relevant drinks and verify the interaction for the exact medicine.',
        },
        {
          label: 'Safe medicine use:',
          text: 'Be aware of allergies, contraindications, precautions, adverse effects, and situations in which the patient should be referred to the pharmacist.',
        },
      ],
      interactionRoutine: {
        title: 'A Safe Interaction-Checking Routine',
        intro: 'Whenever a new medicine is considered, first check the patient’s other medicines. Then ask about relevant foods, drinks, and supplements. Verify the information using a trusted resource, and discuss any concerns with the supervising pharmacist. This routine helps prevent relying on memory alone.',
        examples: {
          label: 'Examples to study:',
          text: 'Warfarin used with NSAIDs may increase the risk of bleeding. Patients taking warfarin should keep their vitamin K intake consistent. Grapefruit juice also interacts with certain medicines.',
        },
        closingNote: 'These are learning examples, not a complete interaction list or patient-specific advice. Always verify the exact medicine and consider patient-specific factors. Never rely on memory alone.',
      },
    },
    howToTrain: {
      id: 'how-to-train',
      number: '04',
      title: 'How to Train Correctly',
      paragraphs: [
        'Use the same learning cycle during every training placement. Before each shift, prepare by choosing one topic to focus on. Revise the key medicines related to that topic, their indications, important precautions, and any questions you want to ask.',
        'During the shift, observe the pharmacist’s workflow. Pay attention to how prescriptions are handled, how the pharmacist communicates with patients, which safety checks are performed, and when patients are referred for further care.',
        'Ask why decisions are made. For example, ask why a particular medicine is selected, what needs to be checked before it is supplied, and when a patient should be referred. Understanding the reasoning behind decisions is more valuable than memorizing isolated facts.',
        'Practise only under supervision. Begin with appropriate activities such as identifying medicines, reviewing sample prescriptions, and role-playing patient interactions. Your participation should match your level of training and the supervising pharmacist’s instructions.',
        'Verify information carefully. Use reliable references whenever you are uncertain, and confirm important or unclear points with the pharmacist. Do not guess or assume that information is correct.',
        'At the end of the shift, reflect on what you learned. Record new medicines, questions, corrections, and the next steps you want to work on. Reviewing these notes will help you track your progress over time.',
      ],
      learningCycle: {
        label: 'The learning cycle:',
        text: 'Prepare, observe, ask why, practise with supervision, verify, write it down, and review.',
      },
      goldenRule: {
        label: 'Golden rule:',
        text: 'Never guess. If you are unsure, pause, check a trusted source, and ask the supervising pharmacist.',
      },
    },
    trainingRoutine: {
      id: 'training-routine',
      number: '05',
      title: 'Your Training Routine',
      intro: 'Consistency matters more than rushing. Aim for 3–4 hours per training day, five days per week. This provides approximately 15–20 hours of training each week, with two rest days.',
      fourHourShift: {
        title: 'A Sample Four-Hour Shift',
        steps: [
          {
            duration: '30 minutes',
            text: 'Begin with 30 minutes of preparation. Use this time to review the day’s topic and set a clear learning goal.',
          },
          {
            duration: '60 minutes',
            text: 'Spend the next 60 minutes observing the pharmacy workflow and patient interactions.',
          },
          {
            duration: '90 minutes',
            text: 'Dedicate 90 minutes to supervised practice. This may include identifying medicines, interpreting sample prescriptions, and verifying information with the pharmacist.',
          },
          {
            duration: '30 minutes',
            text: 'Spend 30 minutes on counselling practice by observing the pharmacist or participating in role-play to practise clear patient counselling.',
          },
          {
            duration: '30 minutes',
            text: 'Use the final 30 minutes to review what you learned. Update your notebook and write down any questions to discuss during your next shift.',
          },
        ],
      },
      eightWeekTimeline: {
        title: 'Your First Eight Weeks: Learning Timeline',
        items: [
          {
            weeks: 'Weeks 1–2',
            text: 'Focus on orientation, medicine storage, pharmacy workflow, generic and brand names, and common medicines. Become familiar with the pharmacy environment and how medicines are organized.',
          },
          {
            weeks: 'Weeks 3–4',
            text: 'Focus on OTC medicines, common health conditions, and medicines used for chronic diseases. Practise recognizing common medicines and understanding their general uses.',
          },
          {
            weeks: 'Weeks 5–6',
            text: 'Focus on prescription interpretation, administration instructions, and medication safety. Learn how to review basic prescription information and identify points that need checking.',
          },
          {
            weeks: 'Weeks 7–8',
            text: 'Focus on drug interactions, patient counselling, referral points, and integrated supervised practice. Bring together the knowledge and skills developed during the earlier weeks.',
          },
        ],
      },
    },
    tipsAndProgress: {
      id: 'tips-tools-progress',
      number: '06',
      title: 'Tips, Tools & Progress',
      paragraphs: [
        'Small habits can make training much more effective. Choose one topic for each shift. For example, if the topic is hypertension, review it before training and then pay attention to related medicines during the shift.',
        'Learn medicines by drug class. For each class, organize your learning around examples, uses, key cautions, and counselling points. This makes it easier to recognize similarities and differences between medicines.',
        'Use the three-question habit whenever you encounter an unfamiliar medicine: What is it for? What must I check? What should the patient know? These questions encourage you to think about the medicine’s purpose, safety, and appropriate counselling.',
        'Keep a question list. Write down questions during the shift, research them afterwards using reliable resources, and confirm important points with the pharmacist.',
        'Use active recall to strengthen your learning. Close your notes and try to explain the medicine from memory. Then reopen your notes and correct any gaps or misunderstandings.',
        'Ask for feedback at the end of each shift. Ask the supervising pharmacist for one thing you did well and one thing you could improve. Use this feedback to set a goal for your next shift.',
      ],
      learningSequence: {
        label: 'A useful learning sequence:',
        text: 'Notice something new, write it down, look it up, confirm it with the pharmacist, explain it yourself, and review it the following week.',
      },
      notebookAndSelfCheck: {
        title: 'Daily Notebook and Weekly Self-Check',
        paragraphs: [
          'In your daily notebook, record the medicines you learned about, the conditions you encountered, the interactions you checked, counselling points, questions, and one lesson from the shift. Never record identifiable patient information.',
          'At the end of each week, check your progress. Ask yourself whether you can recognize common medicines, explain their indications, identify important precautions, read basic prescriptions, spot potential interactions, communicate clearly, and recognize when you need to ask for help.',
        ],
      },
      safetyRules: {
        title: 'Safety Rules',
        text: 'Always stay within your role as a student. Do not independently diagnose, prescribe, change doses, or recommend prescription-only treatment. Follow local law, pharmacy policy, and your supervisor’s instructions. Protect patient confidentiality, and refer concerns to the pharmacist.',
        motto: 'Be curious. Be consistent. Verify before you act. Ask when unsure.',
      },
    },
  },
};
