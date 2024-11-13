import { Small } from "@/components/typography/small";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface User {
  id: string;
  name: string;
}

interface UserSelectProps {
  onSelectUser: (id: string) => void;
}

export default function UserSelect({ onSelectUser }: UserSelectProps) {
  const [users, setUsers] = useState<User[]>([]);

  const getUsers = async () => {
    try {
      const response = await fetch("http://localhost:3000/users");
      const data: User[] = await response.json();
      setUsers(data); // Set the fetched data to the users state
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const handleSelectUser = (id: string) => {
    onSelectUser(id);
  };

  useEffect(() => {
    getUsers();
  }, [users]); // Pass in users as a dependency to re-fetch users when users state changes (when I change the dataset)

  return (
    <div className="">
      <Small text="User" />
      <Select onValueChange={handleSelectUser}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Choose a user" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {users.map((user) => (
              <SelectItem key={user.id} value={user.id}>
                {user.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
