// =============================
// Function
// =============================
export function updateData(
  currentIndex,
  quizData,
  quizQuestionText,
  quizOptions,
  quizProgressLeft,
  quizProgressRight,
  correct
) {
  // 🛑 Agar index bahar chala gaya to return karo
  if (currentIndex < 0 || currentIndex >= quizData.length) {
    console.warn("Index out of range:", currentIndex);
    return;
  }

  let data = quizData[currentIndex];
  quizQuestionText.textContent = data.question;
  quizProgressLeft.textContent = `Question ${currentIndex + 1} of ${
    quizData.length
  }`;
  quizProgressRight.textContent = `Score: ${correct}/${quizData.length}`;

  quizOptions.forEach((element, index) => {
    element.textContent = data.options[index];
  });

  // console.log(quizData.length, currentIndex);
}
