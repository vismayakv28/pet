import React from "react";
import PetCard from "./PetCard";

const PetList = ({ pets, deletePet }) => {
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} deletePet={deletePet} />
            ))}
        </div>
    );
};

export default PetList;