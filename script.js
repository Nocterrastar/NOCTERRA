
const languageBtn = document.getElementById("languageBtn");
const loginBtn = document.getElementById("loginBtn");
const finalBtn = document.getElementById("finalBtn");
const closeModal = document.getElementById("closeModal");
const loginModal = document.getElementById("loginModal");
const revealBtn = document.getElementById("revealBtn");
const secretMessage = document.getElementById("secretMessage");
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

let currentLanguage = "pt";

function translatePage() {
  document.documentElement.lang =
    currentLanguage === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-pt]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageBtn.textContent =
    currentLanguage === "pt" ? "PT / EN" : "EN / PT";
}

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "pt" ? "en" : "pt";
  translatePage();
});

function openModal() {
  loginModal.classList.add("open");
}

function hideModal() {
  loginModal.classList.remove("open");
}

loginBtn.addEventListener("click", openModal);
finalBtn.addEventListener("click", openModal);
closeModal.addEventListener("click", hideModal);

loginModal.addEventListener("click", event => {
  if (event.target === loginModal) {
    hideModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    hideModal();
  }
});

revealBtn.addEventListener("click", () => {
  secretMessage.classList.toggle("visible");

  const isVisible = secretMessage.classList.contains("visible");

  revealBtn.textContent = isVisible
    ? (currentLanguage === "pt" ? "OCULTAR MENSAGEM" : "HIDE MESSAGE")
    : (currentLanguage === "pt" ? "REVELAR MENSAGEM" : "REVEAL MESSAGE");
});

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// Easter egg: NOCTERRA
let secretSequence = "";

document.addEventListener("keydown", event => {
  if (event.key.length === 1) {
    secretSequence += event.key.toLowerCase();
    secretSequence = secretSequence.slice(-8);

    if (secretSequence === "nocterta") {
      alert("THE SOCIETY IS WATCHING. — FILE Nº 000");
      secretSequence = "";
    }
  }
});

translatePage();
