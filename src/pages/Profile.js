import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const { name, role } = useContext(UserContext);

  return (
    <div>
      <h1>Profile Page</h1>

      <p>Name: {name}</p>
      <p>Role: {role}</p>
    </div>
  );
}

export default Profile;