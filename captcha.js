// ========================================
// ANTI-CLANKER CAPTCHA SYSTEM
// ========================================

// Question Bank (Contextual Understanding)
const CAPTCHA_QUESTIONS = [
  // ===== TEXT MESSAGE INTERPRETATION =====
  {
    question: "Someone replies 'okay.' with a period. What does the period mean?",
    answers: [
      { text: "Nothing, just punctuation", correct: false },
      { text: "They're annoyed", correct: true },
      { text: "They're being formal", correct: false },
      { text: "It's grammatically correct", correct: false }
    ],
    feedback: {
      correct: "Right. Punctuation carries emotion in texts.",
      incorrect: "Think about tone in digital communication."
    }
  },
  {
    question: "You send a long message. They reply 'lol'. How do they feel about what you said?",
    answers: [
      { text: "Found it funny", correct: false },
      { text: "Didn't actually read it", correct: true },
      { text: "Acknowledging receipt", correct: false },
      { text: "Expressing amusement", correct: false }
    ],
    feedback: {
      correct: "Correct. Single 'lol' = didn't engage with content.",
      incorrect: "Consider the effort mismatch between your message and their reply."
    }
  },
  {
    question: "Someone takes 3 hours to reply but posts on social media. What's happening?",
    answers: [
      { text: "They forgot to respond", correct: false },
      { text: "They're avoiding you", correct: true },
      { text: "Different notification systems", correct: false },
      { text: "Multitasking priorities", correct: false }
    ],
    feedback: {
      correct: "Yes. They saw it, chose not to reply.",
      incorrect: "If they're active online, they saw your message."
    }
  },
  {
    question: "Friend texts 'I'm fine' in a flat tone. What do they really mean?",
    answers: [
      { text: "They're fine", correct: false },
      { text: "They're not fine", correct: true },
      { text: "Emotional state: stable", correct: false },
      { text: "Statement requires clarification", correct: false }
    ],
    feedback: {
      correct: "Right. Tone matters more than words.",
      incorrect: "Listen to how they said it, not what they said."
    }
  },
  {
    question: "You get left on read for 2 days, then they reply normally. What happened?",
    answers: [
      { text: "They were genuinely busy", correct: false },
      { text: "They didn't want to respond then", correct: true },
      { text: "Technical notification delay", correct: false },
      { text: "Message queue processing error", correct: false }
    ],
    feedback: {
      correct: "Exactly. They chose when to respond.",
      incorrect: "Two days isn't 'busy', it's a choice."
    }
  },
  {
    question: "Someone sends 'haha' vs 'HAHA'. What's the difference?",
    answers: [
      { text: "Same meaning, different intensity", correct: false },
      { text: "'haha' is polite, 'HAHA' is genuine", correct: true },
      { text: "Caps lock was activated", correct: false },
      { text: "Volume adjustment in text", correct: false }
    ],
    feedback: {
      correct: "Yes. Lowercase = courtesy laugh, caps = real laughter.",
      incorrect: "Energy levels differ. One is real, one is polite."
    }
  },
  {
    question: "Friend sends multiple texts instead of one long one. They're:",
    answers: [
      { text: "Bad at planning messages", correct: false },
      { text: "Excited and thinking out loud", correct: true },
      { text: "Optimizing message delivery", correct: false },
      { text: "Testing character limits", correct: false }
    ],
    feedback: {
      correct: "Right. Stream of consciousness = enthusiasm.",
      incorrect: "Pay attention to the energy behind communication style."
    }
  },
  {
    question: "Someone replies with just an emoji (👍) to your big news. They're:",
    answers: [
      { text: "Happy for you", correct: false },
      { text: "Not really interested", correct: true },
      { text: "Using efficient communication", correct: false },
      { text: "Acknowledging information", correct: false }
    ],
    feedback: {
      correct: "Correct. Minimal effort = minimal interest.",
      incorrect: "Match the energy. Big news deserves more than an emoji."
    }
  },
  {
    question: "You text 'hey' and get back 'hi' (no punctuation, no emoji). They're:",
    answers: [
      { text: "Neutral", correct: false },
      { text: "Not in the mood to talk", correct: true },
      { text: "Responding efficiently", correct: false },
      { text: "Following greeting protocol", correct: false }
    ],
    feedback: {
      correct: "Yes. Dry response = not interested in conversation.",
      incorrect: "Energy matching tells you everything. This is cold."
    }
  },
  {
    question: "Someone says 'whatever you want' when you ask where to eat. Should you decide?",
    answers: [
      { text: "Yes, they said you can choose", correct: false },
      { text: "No, suggest options for them to pick", correct: true },
      { text: "Proceed with preference selection", correct: false },
      { text: "Execute decision-making authority", correct: false }
    ],
    feedback: {
      correct: "Smart. 'Whatever you want' rarely means that.",
      incorrect: "It's often a test or they're tired of deciding. Offer choices."
    }
  },

  // ===== SOCIAL SITUATIONS =====
  {
    question: "At a party, someone keeps checking their phone. They're probably:",
    answers: [
      { text: "Expecting an important call", correct: false },
      { text: "Uncomfortable and escaping", correct: true },
      { text: "Managing multiple communications", correct: false },
      { text: "Monitoring time-sensitive updates", correct: false }
    ],
    feedback: {
      correct: "Right. Phone = social anxiety escape hatch.",
      incorrect: "Phones are security blankets in uncomfortable situations."
    }
  },
  {
    question: "Someone says 'no offense' before speaking. What's about to happen?",
    answers: [
      { text: "They'll state a fact", correct: false },
      { text: "They're about to offend you", correct: true },
      { text: "They're providing honest feedback", correct: false },
      { text: "Disclaimer protocol activated", correct: false }
    ],
    feedback: {
      correct: "Yes. 'No offense' = incoming offense.",
      incorrect: "It's a warning label. Brace yourself."
    }
  },
  {
    question: "Friend brings their new partner to every hangout without asking. What are they doing?",
    answers: [
      { text: "Including their partner in their life", correct: false },
      { text: "Insecure about leaving them alone", correct: true },
      { text: "Optimizing social integration", correct: false },
      { text: "Expanding group dynamics", correct: false }
    ],
    feedback: {
      correct: "Exactly. It's about their insecurity, not inclusion.",
      incorrect: "Healthy relationships allow separate friend time."
    }
  },
  {
    question: "Someone laughs at their own joke and no one else does. What should you do?",
    answers: [
      { text: "Stay silent, it wasn't funny", correct: false },
      { text: "Laugh a little to be kind", correct: true },
      { text: "Provide constructive humor feedback", correct: false },
      { text: "Analyze why the joke failed", correct: false }
    ],
    feedback: {
      correct: "Right. Small kindness costs nothing.",
      incorrect: "Empathy matters. Save them from awkwardness."
    }
  },
  {
    question: "Person avoids eye contact during conversation. What does it mean?",
    answers: [
      { text: "They're lying", correct: false },
      { text: "Could be many things - context matters", correct: true },
      { text: "Deception probability elevated", correct: false },
      { text: "Confidence deficit detected", correct: false }
    ],
    feedback: {
      correct: "Correct. Could be shyness, culture, neurodivergence, or thinking.",
      incorrect: "Don't jump to conclusions. Humans are complex."
    }
  },
  {
    question: "Someone says 'we should hang out sometime!' but never follows up. Did they mean it?",
    answers: [
      { text: "Yes, but life got busy", correct: false },
      { text: "No, it's a polite exit phrase", correct: true },
      { text: "Intent logged, execution pending", correct: false },
      { text: "Scheduling conflict probability high", correct: false }
    ],
    feedback: {
      correct: "Right. Social pleasantries aren't commitments.",
      incorrect: "If they meant it, they'd suggest actual plans."
    }
  },
  {
    question: "Friend shows up 30 minutes late to your event. You should:",
    answers: [
      { text: "Be upset, your time matters", correct: false },
      { text: "Let it go unless it's a pattern", correct: true },
      { text: "Recalculate friendship value metrics", correct: false },
      { text: "Document for future reference", correct: false }
    ],
    feedback: {
      correct: "Yes. Once is life, repeated is disrespect.",
      incorrect: "Give grace first, set boundaries if it repeats."
    }
  },
  {
    question: "Someone crosses their arms while you're talking. What does it mean?",
    answers: [
      { text: "They're defensive", correct: false },
      { text: "Impossible to know without more context", correct: true },
      { text: "Defensive posture detected", correct: false },
      { text: "Disagreement body language confirmed", correct: false }
    ],
    feedback: {
      correct: "Right. Could be cold, comfortable, or thinking.",
      incorrect: "Body language isn't a code to crack. Context is everything."
    }
  },
  {
    question: "Group chat goes silent immediately after your message. What likely happened?",
    answers: [
      { text: "Coincidental timing", correct: false },
      { text: "You killed the vibe", correct: true },
      { text: "Simultaneous activity cessation", correct: false },
      { text: "Network synchronization delay", correct: false }
    ],
    feedback: {
      correct: "Unfortunately yes. But at least you're self-aware.",
      incorrect: "Timing tells the story. You said something off."
    }
  },
  {
    question: "Someone gives you a compliment then immediately asks for a favor. What's happening?",
    answers: [
      { text: "Coincidental timing", correct: false },
      { text: "They're buttering you up", correct: true },
      { text: "Sequential communication efficiency", correct: false },
      { text: "Positive reinforcement before request", correct: false }
    ],
    feedback: {
      correct: "Yes. Compliment + favor = manipulation tactic.",
      incorrect: "Pay attention to patterns. This is a setup."
    }
  },

  // ===== WORK/PROFESSIONAL =====
  {
    question: "Boss emails you at 6pm Friday. Should you respond immediately?",
    answers: [
      { text: "Yes, show dedication", correct: false },
      { text: "Only if it's actually urgent", correct: true },
      { text: "Optimal response time: within 1 hour", correct: false },
      { text: "Maintain response consistency", correct: false }
    ],
    feedback: {
      correct: "Right. Boundaries matter. Assess actual urgency.",
      incorrect: "Immediate response trains people to expect it always."
    }
  },
  {
    question: "Coworker says 'per my last email' in their message. They're:",
    answers: [
      { text: "Being helpful with a reminder", correct: false },
      { text: "Annoyed you didn't read it", correct: true },
      { text: "Referencing previous correspondence", correct: false },
      { text: "Maintaining communication thread", correct: false }
    ],
    feedback: {
      correct: "Yes. 'Per my last email' = professional passive aggression.",
      incorrect: "This is workplace code for 'I already told you this.'"
    }
  },
  {
    question: "Manager says 'let's circle back on this.' What does that really mean?",
    answers: [
      { text: "We'll discuss it later", correct: false },
      { text: "I'm avoiding this topic", correct: true },
      { text: "Scheduling follow-up discussion", correct: false },
      { text: "Deferring to future agenda", correct: false }
    ],
    feedback: {
      correct: "Correct. Corporate speak for 'I hope you forget about this.'",
      incorrect: "'Circle back' rarely happens. It's a polite dismissal."
    }
  },
  {
    question: "Someone replies-all to a company-wide email. How does everyone feel?",
    answers: [
      { text: "Informed", correct: false },
      { text: "Annoyed", correct: true },
      { text: "Appreciative of transparency", correct: false },
      { text: "Efficient communication achieved", correct: false }
    ],
    feedback: {
      correct: "Yes. Reply-all is universally hated.",
      incorrect: "Thousands of people don't need your 'thanks' email."
    }
  },
  {
    question: "Colleague says 'that's an interesting approach' to your idea. Translation?",
    answers: [
      { text: "They like it", correct: false },
      { text: "They think it's bad but are being polite", correct: true },
      { text: "Providing neutral feedback", correct: false },
      { text: "Acknowledging alternative methodology", correct: false }
    ],
    feedback: {
      correct: "Right. 'Interesting' = diplomatic 'no.'",
      incorrect: "Corporate politeness hides disagreement. Read between lines."
    }
  },
  {
    question: "Boss schedules a 'quick chat' with no context. You feel:",
    answers: [
      { text: "Neutral, it's just a meeting", correct: false },
      { text: "Nervous, something might be wrong", correct: true },
      { text: "Prepared for information exchange", correct: false },
      { text: "Awaiting agenda details", correct: false }
    ],
    feedback: {
      correct: "Yes. Vague + boss = anxiety trigger.",
      incorrect: "Human instinct says: no context = potential bad news."
    }
  },
  {
    question: "Coworker takes credit for your work in a meeting. Best response?",
    answers: [
      { text: "Call them out publicly", correct: false },
      { text: "Address it privately after", correct: true },
      { text: "Document for HR escalation", correct: false },
      { text: "Recalculate collaboration protocols", correct: false }
    ],
    feedback: {
      correct: "Smart. Private conversation maintains professionalism.",
      incorrect: "Public confrontation creates drama. Handle it privately first."
    }
  },
  {
    question: "Someone says 'I'll let you get back to work' during conversation. They mean:",
    answers: [
      { text: "You look busy", correct: false },
      { text: "They want to end this conversation", correct: true },
      { text: "Recognizing productivity priorities", correct: false },
      { text: "Respecting your time allocation", correct: false }
    ],
    feedback: {
      correct: "Yes. Polite exit phrase.",
      incorrect: "It's their way of ending the chat, not about your workload."
    }
  },
  {
    question: "Manager asks 'do you have a minute?' How long will it actually take?",
    answers: [
      { text: "One minute", correct: false },
      { text: "At least 15-30 minutes", correct: true },
      { text: "Estimated time: 60 seconds", correct: false },
      { text: "Brief duration confirmed", correct: false }
    ],
    feedback: {
      correct: "Right. 'A minute' never means a minute.",
      incorrect: "Classic underestimation. Always means longer."
    }
  },
  {
    question: "Meeting scheduled for 4:30pm Friday. What's the real message?",
    answers: [
      { text: "Urgent matter needs discussion", correct: false },
      { text: "Someone doesn't respect work-life boundaries", correct: true },
      { text: "Optimal end-of-week scheduling", correct: false },
      { text: "Final agenda slot available", correct: false }
    ],
    feedback: {
      correct: "Exactly. Friday late afternoon = boundary violation.",
      incorrect: "This timing shows disregard for personal time."
    }
  },

  // ===== DATING/RELATIONSHIPS =====
  {
    question: "Date says 'I'm not looking for anything serious right now.' What do they mean?",
    answers: [
      { text: "They're being honest about availability", correct: false },
      { text: "They mean 'not with you'", correct: true },
      { text: "Current relationship goals: casual", correct: false },
      { text: "Commitment level: undefined", correct: false }
    ],
    feedback: {
      correct: "Right. If they were into you, they'd reconsider.",
      incorrect: "Actions reveal feelings. This is a soft rejection."
    }
  },
  {
    question: "Someone watches all your stories but never messages. They're:",
    answers: [
      { text: "Interested but shy", correct: false },
      { text: "Just keeping tabs on you", correct: true },
      { text: "Consuming available content", correct: false },
      { text: "Passive engagement mode", correct: false }
    ],
    feedback: {
      correct: "Yes. Watching isn't interest, it's curiosity.",
      incorrect: "If they wanted to talk, they'd message. This is observation."
    }
  },
  {
    question: "Partner says 'I'm not mad.' Are they mad?",
    answers: [
      { text: "No, they said they're not", correct: false },
      { text: "Yes, definitely", correct: true },
      { text: "Emotional status: not angry", correct: false },
      { text: "Statement accepted as accurate", correct: false }
    ],
    feedback: {
      correct: "Yes. 'I'm not mad' = definitely mad.",
      incorrect: "Classic tell. The denial confirms the emotion."
    }
  },
  {
    question: "First date suggests splitting the bill. What does it mean?",
    answers: [
      { text: "They believe in equality", correct: false },
      { text: "Impossible to know from this alone", correct: true },
      { text: "Financial independence protocol", correct: false },
      { text: "Modern dating standards applied", correct: false }
    ],
    feedback: {
      correct: "Right. Could mean anything. Don't overthink one gesture.",
      incorrect: "One action doesn't define interest. Look at overall behavior."
    }
  },
  {
    question: "Someone takes hours to text back but is 'active now.' What's happening?",
    answers: [
      { text: "They're busy with other conversations", correct: false },
      { text: "They're talking to other people, not prioritizing you", correct: true },
      { text: "Managing multiple communication threads", correct: false },
      { text: "Activity status vs response time mismatch", correct: false }
    ],
    feedback: {
      correct: "Yes. Active but not responding to you = you're not the priority.",
      incorrect: "Priority is revealed by action, not availability."
    }
  },
  {
    question: "Partner gives one-word answers suddenly. Something's wrong?",
    answers: [
      { text: "They're just tired", correct: false },
      { text: "Yes, something's definitely wrong", correct: true },
      { text: "Communication efficiency mode", correct: false },
      { text: "Low energy response pattern", correct: false }
    ],
    feedback: {
      correct: "Right. Sudden change = something happened.",
      incorrect: "Shift in pattern signals a problem. Pay attention."
    }
  },
  {
    question: "Date cancels last minute but doesn't reschedule. What does it mean?",
    answers: [
      { text: "Life happened, they'll reach out", correct: false },
      { text: "They're not actually interested", correct: true },
      { text: "Schedule conflict requiring adjustment", correct: false },
      { text: "Postponement without confirmation", correct: false }
    ],
    feedback: {
      correct: "Yes. Interested people suggest new times.",
      incorrect: "Cancel + no reschedule = they're done."
    }
  },
  {
    question: "Someone likes your old photos from 2 years ago at 2am. They're:",
    answers: [
      { text: "Randomly scrolling", correct: false },
      { text: "Definitely stalking your profile", correct: true },
      { text: "Browsing historical content", correct: false },
      { text: "Automated engagement detected", correct: false }
    ],
    feedback: {
      correct: "Yes. Deep dive at 2am = interested.",
      incorrect: "Nobody 'accidentally' goes back 2 years. This is intentional."
    }
  },
  {
    question: "Partner asks 'what are you thinking?' Should you always be honest?",
    answers: [
      { text: "Yes, honesty is important", correct: false },
      { text: "Depends on what you're actually thinking", correct: true },
      { text: "Transparency protocol required", correct: false },
      { text: "Full disclosure optimal", correct: false }
    ],
    feedback: {
      correct: "Smart. Sometimes 'nothing' really is the better answer.",
      incorrect: "Radical honesty about every random thought isn't always wise."
    }
  },
  {
    question: "Someone says 'it's fine' but their tone/face says otherwise. What do you believe?",
    answers: [
      { text: "The words - they said it's fine", correct: false },
      { text: "The tone and face - it's not fine", correct: true },
      { text: "Verbal statement takes precedence", correct: false },
      { text: "Analyze both data points equally", correct: false }
    ],
    feedback: {
      correct: "Right. Nonverbal communication is more honest.",
      incorrect: "When words and body language conflict, trust the body."
    }
  },

  // ===== MODERN INTERNET/CULTURE =====
  {
    question: "Someone comments 'this you?' with an old screenshot. What are they doing?",
    answers: [
      { text: "Asking for confirmation", correct: false },
      { text: "Calling out hypocrisy", correct: true },
      { text: "Fact-checking previous statement", correct: false },
      { text: "Requesting identity verification", correct: false }
    ],
    feedback: {
      correct: "Yes. Internet accountability culture.",
      incorrect: "This is how people expose contradictions online."
    }
  },
  {
    question: "Friend sends a meme at 3am with no context. They're:",
    answers: [
      { text: "Awake and randomly scrolling", correct: false },
      { text: "Can't sleep and thinking of you", correct: true },
      { text: "Automated content sharing", correct: false },
      { text: "Off-hours communication logged", correct: false }
    ],
    feedback: {
      correct: "Right. 3am meme = you're on their mind.",
      incorrect: "Middle of night + thinking of you = you matter to them."
    }
  },
  {
    question: "Someone quote tweets you instead of replying. What's the energy?",
    answers: [
      { text: "They want to add commentary", correct: false },
      { text: "They want their audience to see", correct: true },
      { text: "Amplifying conversation reach", correct: false },
      { text: "Public response protocol", correct: false }
    ],
    feedback: {
      correct: "Yes. QT = performative disagreement.",
      incorrect: "Quote tweets are for showing off to followers, not conversation."
    }
  },
  {
    question: "Person replies with 'bestie...' at the start. What's coming?",
    answers: [
      { text: "Friendly advice", correct: false },
      { text: "They're about to criticize your take", correct: true },
      { text: "Affectionate greeting initiated", correct: false },
      { text: "Establishing rapport first", correct: false }
    ],
    feedback: {
      correct: "Right. 'Bestie' = incoming reality check.",
      incorrect: "It's the internet's way of saying 'you're wrong, friend.'"
    }
  },
  {
    question: "Someone posts 'if you know you know' with no explanation. Should you ask?",
    answers: [
      { text: "Yes, to be included", correct: false },
      { text: "No, it's intentionally exclusive", correct: true },
      { text: "Request context for clarity", correct: false },
      { text: "Seek information to process", correct: false }
    ],
    feedback: {
      correct: "Right. IYKYK is gatekeeping by design.",
      incorrect: "Asking proves you're not in the group. That's the point."
    }
  },
  {
    question: "Friend reacts with '💀' to your message. What does it actually mean?",
    answers: [
      { text: "Literal death reference", correct: false },
      { text: "Context-dependent - could mean funny or dramatic", correct: true },
      { text: "Skull emoji protocol", correct: false },
      { text: "Standardized reaction symbol", correct: false }
    ],
    feedback: {
      correct: "Yes. Modern emoji usage is contextual.",
      incorrect: "Same emoji means different things. Read the situation."
    }
  },
  {
    question: "Someone comments 'no thoughts just vibes.' They're saying:",
    answers: [
      { text: "They have nothing to contribute", correct: false },
      { text: "Don't overthink it, just enjoy", correct: true },
      { text: "Cognitive processing suspended", correct: false },
      { text: "Emotion-only mode engaged", correct: false }
    ],
    feedback: {
      correct: "Right. It's about being present, not analyzing.",
      incorrect: "Sometimes feeling > thinking. That's the message."
    }
  },
  {
    question: "Person uses '✨' sparkles around random words. What's it for?",
    answers: [
      { text: "Decoration", correct: false },
      { text: "Sarcasm or ironic emphasis", correct: true },
      { text: "Visual enhancement activated", correct: false },
      { text: "Highlighting key terms", correct: false }
    ],
    feedback: {
      correct: "Yes. Sparkles = ironic special emphasis.",
      incorrect: "Internet culture uses sparkles sarcastically most of the time."
    }
  },
  {
    question: "Friend posts a vague sad quote. Should you ask if they're okay?",
    answers: [
      { text: "No, they're just sharing content", correct: false },
      { text: "Yes, but privately not publicly", correct: true },
      { text: "Monitor for additional indicators", correct: false },
      { text: "Await direct communication request", correct: false }
    ],
    feedback: {
      correct: "Right. Check in privately. Vague posts = cry for help.",
      incorrect: "Sad posting is often a signal. Be a good friend."
    }
  },
  {
    question: "Someone sends a TikTok instead of explaining. They're:",
    answers: [
      { text: "Being lazy", correct: false },
      { text: "Letting the video explain better than they could", correct: true },
      { text: "Delegating communication effort", correct: false },
      { text: "Outsourcing explanation task", correct: false }
    ],
    feedback: {
      correct: "Yes. 'This explains it' is valid modern communication.",
      incorrect: "Sometimes a video says it better. That's not laziness."
    }
  }
];

// Captcha State
let currentQuestionIndex = 0;
let selectedQuestions = [];
let correctAnswers = 0;
const TOTAL_QUESTIONS = 3;

// DOM Elements
let overlay, questionEl, answersEl, feedbackEl, progressEl, successEl;

// Initialize Captcha
document.addEventListener('DOMContentLoaded', () => {
  // Check if already passed (session storage)
  if (sessionStorage.getItem('captchaPassed') === 'true') {
    passCaptcha();
    return;
  }

  // Get DOM elements
  overlay = document.getElementById('captcha-overlay');
  questionEl = document.getElementById('captcha-question');
  answersEl = document.getElementById('captcha-answers');
  feedbackEl = document.getElementById('captcha-feedback');
  progressEl = document.getElementById('current-question');
  successEl = document.getElementById('captcha-success');

  // Select 3 random questions
  selectedQuestions = getRandomQuestions(CAPTCHA_QUESTIONS, TOTAL_QUESTIONS);

  // Load first question
  loadQuestion();
});

// Get random questions from bank
function getRandomQuestions(questions, count) {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Load current question
function loadQuestion() {
  const question = selectedQuestions[currentQuestionIndex];
  
  // Update progress
  progressEl.textContent = currentQuestionIndex + 1;

  // Set question text
  questionEl.textContent = question.question;

  // Clear previous answers and feedback
  answersEl.innerHTML = '';
  feedbackEl.innerHTML = '';

  // Shuffle answers
  const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);

  // Create answer buttons
  shuffledAnswers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'captcha-answer-btn';
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    button.addEventListener('click', () => handleAnswer(button, answer.correct, question));
    answersEl.appendChild(button);
  });

  // Fade in animation
  answersEl.style.animation = 'none';
  setTimeout(() => {
    answersEl.style.animation = 'captchaSlideIn 0.5s ease';
  }, 10);
}

// Handle answer selection
function handleAnswer(button, isCorrect, question) {
  // Disable all buttons temporarily
  const allButtons = answersEl.querySelectorAll('.captcha-answer-btn');
  allButtons.forEach(btn => btn.style.pointerEvents = 'none');

  // Mark selected button
  button.classList.add('selected');

  // Wait a moment, then show feedback
  setTimeout(() => {
    if (isCorrect) {
      button.classList.add('correct');
      showFeedback(question.feedback.correct, 'success');
      
      // Wait, then move to next question or finish
      setTimeout(() => {
        correctAnswers++;
        currentQuestionIndex++;
        
        if (currentQuestionIndex < TOTAL_QUESTIONS) {
          loadQuestion();
        } else {
          showSuccess();
        }
      }, 1500);
      
    } else {
      button.classList.add('incorrect');
      showFeedback(question.feedback.incorrect, 'error');
      
      // Re-enable buttons for retry after delay
      setTimeout(() => {
        button.classList.remove('selected', 'incorrect');
        allButtons.forEach(btn => btn.style.pointerEvents = 'auto');
      }, 2000);
    }
  }, 300);
}

// Show feedback message
function showFeedback(message, type) {
  const feedbackMsg = document.createElement('div');
  feedbackMsg.className = `feedback-message ${type}`;
  feedbackMsg.textContent = message;
  
  feedbackEl.innerHTML = '';
  feedbackEl.appendChild(feedbackMsg);
  feedbackEl.classList.add('show');
}

// Show success state
function showSuccess() {
  // Hide question container
  document.querySelector('.captcha-question-container').style.display = 'none';
  document.querySelector('.captcha-progress').style.display = 'none';
  feedbackEl.style.display = 'none';

  // Show success message
  successEl.style.display = 'block';

  // Wait, then pass captcha
  setTimeout(() => {
    passCaptcha();
  }, 2000);
}

// Pass captcha and reveal site
function passCaptcha() {
  // Mark as passed in session
  sessionStorage.setItem('captchaPassed', 'true');
  
  // Add class to body
  document.body.classList.add('captcha-passed');
  
  // Get overlay if not already stored
  const captchaOverlay = overlay || document.getElementById('captcha-overlay');
  
  // Fade out overlay if it exists
  if (captchaOverlay) {
    captchaOverlay.classList.add('passed');
    
    // Remove overlay from DOM after animation
    setTimeout(() => {
      if (captchaOverlay && captchaOverlay.parentNode) {
        captchaOverlay.remove();
      }
    }, 1500);
  }
}