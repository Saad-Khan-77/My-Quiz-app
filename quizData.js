// =============================
// Quiz Data
// =============================

// export const quizData = [
//   {
//     question: "Q.1 Which CSS property is used to change the text color?",
//     options: [
//       "A. text-align",
//       "B. font-size",
//       "C. color",
//       "D. background-color",
//     ],
//     correctAnswer: 2,
//   },
//   {
//     question: "Q.2 What does CSS stand for?",
//     options: [
//       "A. Cascading Style Sheets",
//       "B. Computer Style Sheets",
//       "C. Creative Style Sheets",
//       "D. Colorful Style Sheets",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     question: "Q3. Which HTML tag is used to create a hyperlink?",
//     options: ["A. <a>", "B. <link>", "C. <href>", "D. <url>"],
//     correctAnswer: 0,
//   },
//   {
//     question: "Q4. Inside which HTML element do we put the JavaScript?",
//     options: ["A. <js>", "B. <script>", "C. <javascript>", "D. <code>"],
//     correctAnswer: 1,
//   },
//   {
//     question: "Q5.Which symbol is used for single-line comments in JavaScript?",
//     options: ["A. <!-- -->", "B. //", "C. #", "D. **"],
//     correctAnswer: 1,
//   },
//   {
//     question: "Q6. Which CSS property controls the size of text?",
//     options: [
//       "A. text-style",
//       "B. font-size",
//       "C. text-size",
//       "D. font-weight",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     question:
//       "Q7. How do you write 'Hello World' in an alert box in JavaScript?",
//     options: [
//       "A. msg('Hello World');",
//       "B. alert('Hello World');",
//       "C. alertBox('Hello World');",
//       "D. console.log('Hello World');",
//     ],
//     correctAnswer: 1,
//   },
// ];

export async function getData(
  quizTopicInput,
  quizDifficultySelect,
  quizQuestionCountInput
) {
  // Get quiz topic, difficulty, and number of questions (default 5 if invalid input)
  let quizTopic = quizTopicInput.value.trim();
  let quizDifficulty = quizDifficultySelect.value;
  let quizQuantity = Number(quizQuestionCountInput.value);
  quizQuantity = quizQuantity > 0 && quizQuantity <= 25 ? quizQuantity : 5;

  if (!quizTopic) {
    alert("⚠️ Please enter a quiz topic before starting.");
    return; // agar topic empty hua toh function exit
  }

  const gemini_Key = "AIzaSyAegGZv-hv6a24V6v310WgMvozpL8Po1gw";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${gemini_Key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Return ONLY valid JSON (no extra text, no code fences).
                        Generate ${quizQuantity} multiple-choice quiz questions on topic "${quizTopic}" with difficulty ${quizDifficulty}.
                        Each question should have 1 correct answer and 3 wrong options.
                        Each item must be:
                        {
                          "question": "string",
                          "options": ["A","B","C","D"],
                          "correctAnswer": 0
                        }`,
              },
            ],
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }

  const data = await response.json();
  let rawText = data.candidates[0].content.parts[0].text;
  let quizArray = JSON.parse(rawText);

  console.log("AI quiz data:", quizArray);

  return quizArray;
}
