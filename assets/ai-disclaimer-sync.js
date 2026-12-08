// make AI use disclaimer only appear when AI considerations box is expanded 
document.addEventListener("DOMContentLoaded", () => {

  // find all AI considerations boxes
  document.querySelectorAll("details.ai-considerations").forEach(box => {

    // check element following AI considerations box
    let disclaimer = box.nextElementSibling;

    // look for element that is a column marin and ai-disclaimer class
    while (disclaimer &&
           !(disclaimer.classList.contains("column-margin") &&
             disclaimer.querySelector(".ai-disclaimer"))) {
      disclaimer = disclaimer.nextElementSibling;
    }
  
    // if no such box is found, then stop
    if (!disclaimer) return;

    // define function to show or hide disclaimer based on whether AI box is 
    // open or closed 
    function update() {
      disclaimer.style.display = box.open ? "" : "none";
    }

    // set initial AI disclaimer visibility when page loads
    update();

    // update the disclaimer when the box is opened or closed
    box.addEventListener("toggle", update);

  });

});
