import React, { useState } from "react";
import AddPetForm from "./AddPetForm";
import PetList from "./PetList";
import SearchBar from "./SearchBar";
import NotFound from "./NotFound";

const Home = () => {
    const [pets, setPets] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    // Add new pet
    const addPet = (pet) => {
        setPets([...pets, { ...pet, id: Date.now() }]);
    };

    // Delete pet by id
    const deletePet = (id) => {
        setPets(pets.filter((pet) => pet.id !== id));
    };

    // Filter pets by search
    const filteredPets = pets.filter(
        (pet) =>
            pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ padding: "20px" }}>
            <h1>Pet Adoption Management</h1>
            <AddPetForm addPet={addPet} />
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            {filteredPets.length > 0 ? (
                <PetList pets={filteredPets} deletePet={deletePet} />
            ) : (
                <NotFound />
            )}
        </div>
    );
};

export default Home;