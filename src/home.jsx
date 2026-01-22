import { UserContext } from "./context/UserContext";
import { useContext } from "react";

function Home() {
    // consume the data

    const user = useContext(UserContext);
  return (
    <div>
        <h1>User Info</h1>
      <h3>Name: {user.name}</h3>
      <h3>Role: {user.role}</h3>
      <h3>Email: {user.email}</h3>
    </div>
  );
}

export default Home;