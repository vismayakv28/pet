import React, { useState } from "react";

const AddPetForm = ({ addPet }) => {
    const [name, setName] = useState("");
    const [breed, setBreed] = useState("");
    const [age, setAge] = useState("");
    const [vaccinated, setVaccinated] = useState("No");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !breed || !age) return alert("All fields are required!");
        addPet({ name, breed, age, vaccinated });
        setName("");
        setBreed("");
        setAge("");
        setVaccinated("No");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="Pet Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Breed"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
            />
            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            <select
                value={vaccinated}
                onChange={(e) => setVaccinated(e.target.value)}
            >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
            </select>
            <button type="submit">Add Pet</button>
        </form>
    );
};

export default AddPetForm;