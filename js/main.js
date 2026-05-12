document.addEventListener("DOMContentLoaded", () => {
  let currentUtterance = null;

  function speakText(text, rate = 1) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = "es-ES";
    currentUtterance.rate = rate;
    window.speechSynthesis.speak(currentUtterance);
  }

  function togglePauseSpeech() {
    if (!("speechSynthesis" in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
    } else if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  function stopSpeech() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
  }

  const introText = `
  Los sistemas de ecuaciones lineales permiten representar situaciones en las que varias variables están relacionadas entre sí.
  Por eso son fundamentales en áreas como la ingeniería, la informática, la economía y otras ciencias aplicadas.
  En esta unidad comprenderás qué es un sistema de ecuaciones lineales, identificarás sus elementos principales y reconocerás los diferentes tipos de soluciones que pueden presentarse.
  `;

  const objectivesText = `
  Objetivos de aprendizaje.
  Comprender el concepto de sistema de ecuaciones lineales y su importancia dentro del álgebra lineal.
  Identificar las variables, coeficientes y términos independientes que conforman un sistema de ecuaciones.
  Analizar los diferentes tipos de soluciones que pueden presentarse en un sistema de ecuaciones lineales.
  Aplicar procedimientos básicos para la resolución de sistemas de ecuaciones en distintos contextos matemáticos.
  `;

  const speakBtn = document.getElementById("speak-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const stopBtn = document.getElementById("stop-btn");
  const speedRange = document.getElementById("speed-range");

  if (speakBtn) {
    speakBtn.addEventListener("click", () => {
      const rate = speedRange ? Number(speedRange.value) : 1;
      speakText(introText, rate);
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", togglePauseSpeech);
  }

  if (stopBtn) {
    stopBtn.addEventListener("click", stopSpeech);
  }

  const speakObjBtn = document.getElementById("speak-obj-btn");
  const pauseObjBtn = document.getElementById("pause-obj-btn");
  const stopObjBtn = document.getElementById("stop-obj-btn");
  const speedObjRange = document.getElementById("speed-obj-range");

  if (speakObjBtn) {
    speakObjBtn.addEventListener("click", () => {
      const rate = speedObjRange ? Number(speedObjRange.value) : 1;
      speakText(objectivesText, rate);
    });
  }

  if (pauseObjBtn) {
    pauseObjBtn.addEventListener("click", togglePauseSpeech);
  }

  if (stopObjBtn) {
    stopObjBtn.addEventListener("click", stopSpeech);
  }

  // ACTIVIDAD 1
  let draggedItem = null;

  const dragItems = document.querySelectorAll(".drag-item");
  const dropZones = document.querySelectorAll(".drop-zone");
  const dragItemsContainer = document.getElementById("drag-items-container");
  const checkDragBtn = document.getElementById("check-drag-btn");
  const resetDragBtn = document.getElementById("reset-drag-btn");
  const dragFeedback = document.getElementById("drag-feedback");

  dragItems.forEach((item) => {
    item.addEventListener("dragstart", () => {
      draggedItem = item;
    });
  });

  dropZones.forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("hovered");
    });

    zone.addEventListener("dragleave", () => {
      zone.classList.remove("hovered");
    });

    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("hovered");
      if (draggedItem) {
        zone.appendChild(draggedItem);
      }
    });
  });

  if (checkDragBtn && dragFeedback) {
    checkDragBtn.addEventListener("click", () => {
      let correct = true;

      dropZones.forEach((zone) => {
        const accepted = zone.dataset.accept;
        zone.querySelectorAll(".drag-item").forEach((item) => {
          if (item.dataset.type !== accepted) correct = false;
        });
      });

      const totalPlaced = document.querySelectorAll(".drop-zone .drag-item").length;
      const totalItems = document.querySelectorAll(".drag-item").length;

      if (totalPlaced < totalItems) {
        dragFeedback.className = "activity-feedback incorrect";
        dragFeedback.textContent = "Aún faltan elementos por clasificar.";
        return;
      }

      if (correct) {
        dragFeedback.className = "activity-feedback correct";
        dragFeedback.textContent = "¡Muy bien! Clasificaste correctamente variables, coeficientes y términos independientes.";
      } else {
        dragFeedback.className = "activity-feedback incorrect";
        dragFeedback.textContent = "Hay algunos elementos ubicados en una categoría incorrecta. Intenta nuevamente.";
      }
    });
  }

  if (resetDragBtn && dragFeedback && dragItemsContainer) {
    resetDragBtn.addEventListener("click", () => {
      document.querySelectorAll(".drop-zone .drag-item").forEach((item) => {
        dragItemsContainer.appendChild(item);
      });

      dragFeedback.className = "activity-feedback";
      dragFeedback.textContent = "";
    });
  }

  // ACTIVIDAD 2
  const checkFillBtn = document.getElementById("check-fill-btn");
  const resetFillBtn = document.getElementById("reset-fill-btn");
  const fillFeedback = document.getElementById("fill-feedback");

  function normalizarTexto(texto) {
    return texto.replace(/\s+/g, "").toLowerCase();
  }

  if (checkFillBtn && fillFeedback) {
    checkFillBtn.addEventListener("click", () => {
      const fill1 = normalizarTexto(document.getElementById("fill1")?.value || "");
      const fill2 = normalizarTexto(document.getElementById("fill2")?.value || "");
      const fill3 = document.getElementById("fill3")?.value || "";
      const fill4 = document.getElementById("fill4")?.value || "";

      const paso1Correcto = fill1 === "6-x";
      const paso2Correcto = fill2 === "6-x";
      const paso3Correcto = fill3 === "2";
      const paso4Correcto = fill4 === "4";

      if (paso1Correcto && paso2Correcto && paso3Correcto && paso4Correcto) {
        fillFeedback.className = "activity-feedback correct";
        fillFeedback.textContent = "¡Excelente! Completaste correctamente el procedimiento y la solución final es x = 2, y = 4.";
      } else {
        fillFeedback.className = "activity-feedback incorrect";
        fillFeedback.textContent = "Hay uno o más pasos incorrectos. Revisa el despeje, la sustitución y los valores finales.";
      }
    });
  }

  if (resetFillBtn && fillFeedback) {
    resetFillBtn.addEventListener("click", () => {
      ["fill1", "fill2", "fill3", "fill4"].forEach((id) => {
        const input = document.getElementById(id);
        if (input) input.value = "";
      });

      fillFeedback.className = "activity-feedback";
      fillFeedback.textContent = "";
    });
  }

  // EVALUACIÓN
  const quizQuestions = document.querySelectorAll(".quiz-question");
  const finishQuizBtn = document.getElementById("finish-quiz-btn");
  const resetQuizBtn = document.getElementById("reset-quiz-btn");
  const quizResult = document.getElementById("quiz-result");

  quizQuestions.forEach((question) => {
    const options = question.querySelectorAll(".quiz-option");
    const feedbackBox = question.querySelector(".quiz-feedback");
    const correctFeedback = question.querySelector(".feedback-correct")?.textContent.trim() || "";
    const incorrectFeedback = question.querySelector(".feedback-incorrect")?.textContent.trim() || "";
    const correctAnswer = question.dataset.correct;

    options.forEach((option) => {
      option.addEventListener("click", () => {
        if (question.dataset.answered === "true") return;

        const selected = option.dataset.option;
        question.dataset.answered = "true";
        question.dataset.selected = selected;

        options.forEach((btn) => btn.classList.add("disabled"));

        if (selected === correctAnswer) {
          option.classList.add("correct");
          if (feedbackBox) {
            feedbackBox.textContent = `✅ Correcta. ${correctFeedback}`;
            feedbackBox.className = "quiz-feedback correct";
          }
        } else {
          option.classList.add("incorrect");

          options.forEach((btn) => {
            if (btn.dataset.option === correctAnswer) {
              btn.classList.add("correct");
            }
          });

          if (feedbackBox) {
            feedbackBox.textContent = `❌ Incorrecta. ${incorrectFeedback}`;
            feedbackBox.className = "quiz-feedback incorrect";
          }
        }
      });
    });
  });

  if (finishQuizBtn && quizResult) {
    finishQuizBtn.addEventListener("click", () => {
      let correctCount = 0;
      let answeredCount = 0;

      quizQuestions.forEach((question) => {
        const selected = question.dataset.selected;
        const correct = question.dataset.correct;

        if (selected) {
          answeredCount++;
          if (selected === correct) {
            correctCount++;
          }
        }
      });

      const total = quizQuestions.length;
      const percent = Math.round((correctCount / total) * 100);

      quizResult.classList.add("show");
      quizResult.classList.remove("high", "medium", "low");

      if (answeredCount < total) {
        quizResult.classList.add("medium");
        quizResult.textContent = `Has respondido ${answeredCount} de ${total} preguntas. Puntaje actual: ${correctCount}/${total}. Completa las restantes para obtener el resultado final.`;
        return;
      }

      if (percent >= 80) {
        quizResult.classList.add("high");
        quizResult.textContent = `¡Excelente! Puntaje final: ${correctCount}/${total} (${percent}%). Has comprendido muy bien el tema.`;
      } else if (percent >= 60) {
        quizResult.classList.add("medium");
        quizResult.textContent = `Buen trabajo. Puntaje final: ${correctCount}/${total} (${percent}%). Vas bien, pero aún puedes reforzar algunos conceptos.`;
      } else {
        quizResult.classList.add("low");
        quizResult.textContent = `Puntaje final: ${correctCount}/${total} (${percent}%). Te recomiendo repasar el contenido y volver a intentarlo.`;
      }
    });
  }

  if (resetQuizBtn && quizResult) {
    resetQuizBtn.addEventListener("click", () => {
      quizQuestions.forEach((question) => {
        question.dataset.answered = "false";
        question.dataset.selected = "";

        const options = question.querySelectorAll(".quiz-option");
        const feedbackBox = question.querySelector(".quiz-feedback");

        options.forEach((option) => {
          option.classList.remove("correct", "incorrect", "disabled");
        });

        if (feedbackBox) {
          feedbackBox.textContent = "";
          feedbackBox.className = "quiz-feedback";
        }
      });

      quizResult.textContent = "";
      quizResult.className = "quiz-result";
    });
  }
});