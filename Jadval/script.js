 function jadvalYarat() {

            let qator = document.getElementById("qator").value;
            let ustun = document.getElementById("ustun").value;

            let jadval = "<table>";

            for (let i = 0; i < qator; i++) {

                jadval += "<tr>";

                for (let j = 0; j < ustun; j++) {

                    jadval += "<td></td>";

                }

                jadval += "</tr>";
            }

            jadval += "</table>";

            document.getElementById("natija").innerHTML = jadval;
        }