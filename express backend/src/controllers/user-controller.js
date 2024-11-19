import fs from "fs-extra";
import { datasetPath } from "../../config.js";

export class UserController {

  // Helper function to read users from the users.csv file.
  readUsersFromFile = async () => {
    const users = [];
    const filePath = datasetPath + "/users.csv";

    try {
      const data = await fs.readFile(filePath, "utf8");
      const lines = data.split("\n");

      for (let i = 1; i < lines.length - 1; i++) {
        const [id, name] = lines[i].split(";");
        users.push({ id, name });
      }

      return users;
    } catch (error) {
      console.log(error);
    }
  };

  // API endpoint to get all users
  getAllUsers = async (req, res, next) => {
    try {
      const users = await this.readUsersFromFile();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  };

  getUsernameById = async (userId) => {
    const users = await this.readUsersFromFile();
    const user = users.find((user) => user.id === userId);
    return user.name;
  }

}
