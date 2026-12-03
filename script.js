
const languageBtn = document.getElementById("languageBtn");
const loginBtn = document.getElementById("loginBtn");
const finalBtn = document.getElementById("finalBtn");
const closeModal = document.getElementById("closeModal");
const loginModal = document.getElementById("loginModal");
const revealBtn = document.getElementById("revealBtn");
const secretMessage = document.getElementById("secretMessage");
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

let currentLanguage = localStorage.getItem("nocterra_language") || "pt";

function translatePage() {
  document.documentElement.lang =
    currentLanguage === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-pt]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageBtn.textContent =
    currentLanguage === "pt" ? "PT / EN" : "EN / PT";

  document.title =
    currentLanguage === "pt"
      ? "NOCTERRA — O Portão"
      : "NOCTERRA — The Gate";
}

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "pt" ? "en" : "pt";

  localStorage.setItem("nocterra_language", currentLanguage);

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

// MENSAGEM SECRETA

revealBtn.addEventListener("click", () => {
  secretMessage.classList.toggle("visible");

  const visible = secretMessage.classList.contains("visible");

  revealBtn.textContent = visible
    ? (currentLanguage === "pt" ? "OCULTAR MENSAGEM" : "HIDE MESSAGE")
    : (currentLanguage === "pt" ? "REVELAR MENSAGEM" : "REVEAL MESSAGE");
});

// MENU MOBILE

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// THE VEIL — PRIMEIRO EASTER EGG

let secretSequence = "";

document.addEventListener("keydown", event => {
  if (event.key.length === 1 && !event.ctrlKey && !event.altKey) {
    secretSequence += event.key.toLowerCase();
    secretSequence = secretSequence.slice(-8);

    if (secretSequence === "nocterra") {
      alert(
        "THE SOCIETY IS WATCHING.\n\n" +
        "FILE Nº 000\n\n" +
        "You were not supposed to find this."
      );

      secretSequence = "";
    }
  }
});

// INICIALIZAÇÃO

translatePage();

console.log("NOCTERRA SYSTEM INITIALIZED.");
console.log("THE GATE IS OPEN.");
