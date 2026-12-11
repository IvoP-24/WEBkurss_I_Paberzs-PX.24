const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const input = document.getElementById("ievade");
const pievienotPoga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const dzestIzdarits = document.getElementById('gone-and-done');

let uzdevumi = [
  { teksts: "Iemacities javascript", izdarits: false },
  { teksts: "Uztaisit kafiju", izdarits: false },
  { teksts: "Izlabot majasdarbu", izdarits: true }
];

const saglabatie = localStorage.getItem("n13-uzdevumi");
if (saglabatie !== null) {
  uzdevumi = JSON.parse(saglabatie);
}

console.log(uzdevumi.length);

function zimetSarakstu() {
  saraksts.innerHTML = "";
  let izdaritoSkaits = 0;

  for (let i = 0; i < uzdevumi.length; i++) {
    console.log(i, uzdevumi[i]);

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = uzdevumi[i].teksts + " ";
    li.appendChild(span);

    if (uzdevumi[i].izdarits) {
      li.classList.add("izdarits");
      izdaritoSkaits++;
    }

    span.addEventListener("click", function () {
      uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
      zimetSarakstu();
    });

    const dzest = document.createElement("button");
    dzest.textContent = "Dzest";
    dzest.type = "button";

    dzest.addEventListener("click", function () {
      uzdevumi.splice(i, 1);
      zimetSarakstu();
    });
    

    li.appendChild(dzest);
    saraksts.appendChild(li);
  }

  localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
  skaits.textContent = `Uzdevumi: ${uzdevumi.length}, izdarīti: ${izdaritoSkaits}`;
}

pievienotPoga.addEventListener("click", function () {
  const teksts = input.value.trim();

  if (teksts === "") {
    zina.textContent = "Ievadi uzdevumu!";
    return;
  }


  zina.textContent = "";
  uzdevumi.push({ teksts: teksts, izdarits: false });
  console.log(uzdevumi);
  input.value = "";
  zimetSarakstu();
});
dzestIzdarits.addEventListener('click', function() {
	for(let i = uzdevumi.length - 1; i >= 0; i--){
    		if(uzdevumi[i].izdarits) {
			uzdevumi.splice(i, 1);
}
}
zimetSarakstu();

});

zimetSarakstu();
