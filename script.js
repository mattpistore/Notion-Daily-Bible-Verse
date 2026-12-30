
const API_URL = "https://daily-bible-verse.mattpistore.workers.dev";

async function loadDailyVerse() {
  const verseElement = document.querySelector(".verse");
  const referenceElement = document.querySelector(".reference span:last-child");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Erro ao buscar versículo");
    }

    const data = await response.json();

    verseElement.textContent = `“${data.content}”`;
    referenceElement.textContent = data.reference;

  } catch (error) {
    console.error("Erro ao carregar versículo:", error);
    verseElement.textContent = "Não foi possível carregar o versículo.";
    referenceElement.textContent = "";
  }
}

loadDailyVerse();
