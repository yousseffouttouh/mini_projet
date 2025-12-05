
const card = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });


const cards = document.querySelectorAll(".card");
  const isTouch = "ontouchstart" in window;

  if(isTouch){
    cards.forEach(c =>{
      c.addEventListener("click", ()=>{
        cards.forEach(x => x.classList.remove("active"));
        c.classList.add("active");
      });
    });
  }




window.onload = () => {
    document.querySelectorAll(".box").forEach((box, i) => {
        box.style.opacity = "0";
        box.style.transform = "translateY(20px)";
        setTimeout(() => {
            box.style.transition = "0.6s";
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }, i * 180);
    });
};



document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Votre demande a été envoyée !");
});



        const cards = document.querySelectorAll(".mini-car");

        cards.forEach(card => {
            card.addEventListener("mouseenter", () => {
                card.style.transform = "scale(1.07)";
                card.style.background = "rgba(255,255,255,0.25)";
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "scale(1)";
                card.style.background = "rgba(255,255,255,0.15)";
            });

            card.addEventListener("click", () => {
                alert("Vous avez cliqué : " + card.innerText);
            });
        });


        setInterval(() => {
            document.getElementById("temp").textContent =
                Math.floor(Math.random() * 10) + 1 + "°C";

            document.getElementById("wind").textContent =
                (10 + Math.floor(Math.random() * 20)) + " km/h";

            const pluie = ["500-700 mm", "450-600 mm", "520-680 mm"];
            document.getElementById("rain").textContent =
                pluie[Math.floor(Math.random() * pluie.length)];
        }, 3000);


            const icons = document.querySelectorAll('.social-icons a');

    icons.forEach(icon => {
        icon.addEventListener('click', () => {
            alert(Vous avez cliqué sur ${icon.className});
        });
 });
