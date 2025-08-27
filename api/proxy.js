export default async function handler(req, res) {
  const url = "https://codeberg.org/gachaonline32/petstealerload/raw/branch/main/PetSpawnerLoadingScreen.lua";

  try {
    const response = await fetch(url);
    const text = await response.text();

    res.setHeader("Content-Type", "text/plain");
    res.status(200).send(text);
  } catch (error) {
    res.status(500).send("Error fetching script: " + error.message);
  }
}
