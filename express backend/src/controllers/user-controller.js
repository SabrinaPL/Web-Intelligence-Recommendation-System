import fs from "fs-extra";
import { datasetPath } from "../../config.js";

export class UserController {

  // Gets all users by reading the data from the users.csv file. Sends the users as a JSON response with id and name.
  getAllUsers = async (req, res, next) => {
    const users = [];
    const filePath = datasetPath + "/users.csv";

    try {
      const data = await fs.readFile(filePath, "utf8");
      const lines = data.split("\n");

      for (let i = 1; i < lines.length - 1; i++) {
        const [id, name] = lines[i].split(";");
        users.push({ id, name });
      }

      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  };
}
