      let text =
        "يا ماما ❤️ كل سنة وانتي طيبة وبخير. انتي اغلى انسانة في حياتي، انتي اللي تعبتِ وسهرتي علشاني وربتيني وكبرتينى. مهما اقول كلام مش هيكفيكي. ربنا يخليكي ليا ويديم ضحكتك الجميلة دي دايماً. بحبك جدا يا ماما ❤️";

      let i = 0;

      function typeMessage() {
        if (i < text.length) {
          document.getElementById("message").innerHTML += text.charAt(i);

          i++;

          setTimeout(typeMessage, 70);
        }
      }

      function openGift() {
        document.getElementById("gallery").style.display = "block";

        document.getElementById("song").play();

        typeMessage();

        flowers();

        fireworks();
      }

      function playSong() {
        document.getElementById("song").play();
      }

      function pauseSong() {
        document.getElementById("song").pause();
      }

      function flowers() {
        setInterval(function () {
          let flower = document.createElement("div");

          flower.innerHTML = "🌸";

          flower.style.position = "fixed";

          flower.style.left = Math.random() * 100 + "%";

          flower.style.top = "-10px";

          flower.style.fontSize = "30px";

          document.body.appendChild(flower);

          let move = setInterval(function () {
            flower.style.top = flower.offsetTop + 4 + "px";

            if (flower.offsetTop > window.innerHeight) {
              flower.remove();

              clearInterval(move);
            }
          }, 30);
        }, 500);
      }

      function fireworks() {
        for (let i = 0; i < 50; i++) {
          let spark = document.createElement("div");

          spark.style.position = "fixed";

          spark.style.left = Math.random() * 100 + "%";

          spark.style.top = Math.random() * 100 + "%";

          spark.style.fontSize = "25px";

          document.body.appendChild(spark);

          setTimeout(() => {
            spark.remove();
          }, 2000);
        }
      }