import { useState } from 'react'
import { UserContext } from './context/UserContext';
import Home from './home';

function App() {
  const user ={
    name: "John Doe",
    role: "Admin",
    email: "john.doe@example.com",

  };

  return (
    <>
     <UserContext.Provider value={user}>
      <Home />
     </UserContext.Provider>
    </>
  )
}

export default App
