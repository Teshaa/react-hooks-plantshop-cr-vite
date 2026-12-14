import { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import Search from "./Search";
import PlantList from "./PlantList";

const API_URL = "http://localhost:6001/plants";

function PlantPage() {
  // All plants from the backend (single source of truth)
  const [plants, setPlants] = useState([]);
  // Current text in the search box
  const [searchQuery, setSearchQuery] = useState("");

  // GET: fetch all plants once when the page first loads
  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then(setPlants);
  }, []); // empty dependency array = run only on mount

  // Called by the form after the POST succeeds; appends the new plant to state
  function handleAddPlant(newPlant) {
    setPlants((plants) => [...plants, newPlant]);
  }

  // Derived list: only plants whose name includes the search text (case-insensitive).
  // An empty query matches everything, so clearing the search shows all plants.
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} apiUrl={API_URL} />
      <Search searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <PlantList plants={filteredPlants} />
    </main>
  );
}

export default PlantPage;