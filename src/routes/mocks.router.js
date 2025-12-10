import { Router } from "express";
import { faker } from "@faker-js/faker";
import { generateUser } from "../utils/mocksUser.js";
import User from "../dao/models/User.js";
import Pet from "../dao/models/Pet.js";

const router = Router();


router.get("/mockingpets", (req, res) => {
  const pets = [];

  for (let i = 0; i < 50; i++) {
    pets.push({
      _id: faker.database.mongodbObjectId(),
      name: faker.person.firstName(),
      specie: faker.helpers.arrayElement(["dog", "cat", "bird"]),
      birthDate: faker.date.past(),
    });
  }

  res.json(pets);
});


router.get("/mockingusers", (req, res) => {
  const users = Array.from({ length: 50 }, generateUser);
  res.json(users);
});


router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    
    const userMocks = Array.from({ length: users }, generateUser);

    
    const petMocks = Array.from({ length: pets }, () => ({
      name: faker.person.firstName(),
      specie: faker.helpers.arrayElement(["dog", "cat", "bird"]),
      birthDate: faker.date.past(),
    }));

    
    await User.insertMany(userMocks);
    await Pet.insertMany(petMocks);

    res.json({
      status: "success",
      message: "Datos insertados correctamente",
      inserted: { users, pets },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Error generando datos",
    });
  }
});

export default router;
