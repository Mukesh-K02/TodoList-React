import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Content from "./Components/Content";
import { createContext, useState } from "react";

/*create a createContext hook and export it 
so that the other classes have access to have this data*/
export let UserContext = createContext();

function App() {
  let [user, setUser] = useState({
    uName: "Mukesh",
    age: 35,
    email: "abc@gmail.com",
  });

  // console.log(UserContext);

  return (
    /*create a context provider tag and pass 
    the variable through value attribute */
    <UserContext.Provider value={{ user }}>
      <div className="app">
        <Header />
        <Content />
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
