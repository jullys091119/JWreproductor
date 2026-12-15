
const api = process.env.EXPO_PUBLIC_API_URL;
async function getListSongs(pub) {
  return fetch(`${api}/alabanzas/${pub}`, {headers: {"Content-Type": "application/json"}})
  .then(response => response.json())
  .catch(e=> console.log(e, "Error al obtener las canciones."))
}

function getCovers () {
  return fetch(`${api}/covers`, {headers: {"Content-Type":"applicaitionjson"}})
  .then(response => response.json())
  .catch(e=> console.log(e, "Error al obtener los covers."))
}
export { getListSongs, getCovers }


