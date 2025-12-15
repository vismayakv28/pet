import React from "react";

const PetCard = ({ pet, deletePet }) => {
    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "10px",
                width: "200px",
                borderRadius: "5px",
            }}
        >
            <h3>{pet.name}</h3>
            <p>Breed: {pet.breed}</p>
            <p>Age: {pet.age}</p>
            <p>Vaccinated: {pet.vaccinated}</p>
            <button onClick={() => deletePet(pet.id)}>Delete</button>
        </div>
    );
};

export default PetCard;