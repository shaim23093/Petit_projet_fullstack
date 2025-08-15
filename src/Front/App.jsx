import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [name, setName] = useState("");
  const [realName, setRealName] = useState("");

  const API_URL = "http://localhost:5000/characters";

  
  const fetchCharacters = () => {
    axios.get(API_URL)
      .then(res => setCharacters(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

 
  const addCharacter = () => {
    axios.post(API_URL, { name, realName, universe: "Earth-616" })
      .then(() => {
        setName("");
        setRealName("");
        fetchCharacters();
      });
  };

  
  const deleteCharacter = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => fetchCharacters());
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-violet-700 mb-4">Marvel Characters</h1>
      {/** ajouter un personnage */}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="text"
        placeholder="Real Name"
        value={realName}
        onChange={e => setRealName(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={addCharacter} className="bg-violet-500 text-white p-2 rounded">Add</button>

      {/* Liste des personnages */}
      <ul className="mt-6 space-y-2">
        {characters.map(c => (
          <li key={c.id} className="border p-2 flex justify-between items-center">
            <span>{c.name} ({c.realName})</span>
            <button onClick={() => deleteCharacter(c.id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
