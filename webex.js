/* document.addEventListener("DOMContentLoaded", function() {
  
  // Handle select dropdowns (mcq)
  document.querySelectorAll("select.webex-select").forEach(function(sel) {
    sel.addEventListener("change", function() {
      sel.classList.remove("webex-correct", "webex-incorrect");
      if (sel.value === "correct") {
        sel.classList.add("webex-correct");
      } else if (sel.value !== "") {
        sel.classList.add("webex-incorrect");
      }
    });
  });
  
  // Handle text inputs (fitb)
  document.querySelectorAll("input.webex-input").forEach(function(inp) {
    inp.addEventListener("change", function() {
      inp.classList.remove("webex-correct", "webex-incorrect");
      const correct = inp.getAttribute("data-answer");
      if (inp.value.trim() === correct.trim()) {
        inp.classList.add("webex-correct");
      } else {
        inp.classList.add("webex-incorrect");
      }
    });
  });
  
});
*/

document.addEventListener("DOMContentLoaded", function() {

  // Handle select dropdowns (mcq)
  document.querySelectorAll("select.webex-select").forEach(function(sel) {
    sel.addEventListener("change", function() {
      sel.classList.remove("webex-correct", "webex-incorrect");
      if (sel.value === "answer") {
        sel.classList.add("webex-correct");
      } else if (sel.value !== "" && sel.value !== "blank") {
        sel.classList.add("webex-incorrect");
      }
    });
  });

// Handle text inputs (fitb)
  document.querySelectorAll("input.webex-input").forEach(function(inp) {
    inp.addEventListener("change", function() {
      inp.classList.remove("webex-correct", "webex-incorrect");
      const correct = inp.getAttribute("data-answer");
      if (inp.value.trim() === correct.trim()) {
        inp.classList.add("webex-correct");
      } else {
        inp.classList.add("webex-incorrect");
      }
    });
  });
});