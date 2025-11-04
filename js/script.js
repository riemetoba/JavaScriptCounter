let disLikeBtn = document.getElementById("disLikeBtn");
let likeBtn = document.getElementById("likeBtn");
let result = document.getElementById("result");
// =====================>

likeBtn.addEventListener("click", () => {
  //console.log("hoyeche");
  if (result.innerText < 20) {
    result.innerText++;
  } else {
    likeBtn.style.background = "red";
    likeBtn.style.color = "#fff";
  }
});

// =====================>
disLikeBtn.addEventListener("click", () => {
  if (result.innerText > 0) {
    result.innerText--;
    disLikeBtn.style.background = "red";
    disLikeBtn.style.color = "#fff";
  } else{
     disLikeBtn.style.background = "rgb(40, 86, 211)";
    disLikeBtn.style.color = "#fff";
  }
});
