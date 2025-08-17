// ...existing code...
    // Ambil elemen
    var modal = document.getElementById("imgModal");
    var img = document.getElementById("profileImg");
    var modalImg = document.getElementById("imgZoom");
    var closeBtn = document.getElementsByClassName("close")[0];

    img.onclick = function(){
        modal.style.display = "block";
        modalImg.src = this.src;
    }
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
// ...existing code...
// ...existing code...
document.addEventListener("DOMContentLoaded", function() {
    var modal = document.getElementById("imgModal");
    var img = document.getElementById("profileImg");
    var modalImg = document.getElementById("imgZoom");
    var closeBtn = document.getElementsByClassName("close")[0];

    img.onclick = function(){
        modal.style.display = "flex";
        modalImg.src = this.src;
    }
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});
// ...existing code...