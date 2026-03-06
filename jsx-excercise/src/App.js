import logo from './logo.svg';
import './App.css';
import Controls from './Controls.js';
import UserList from './UserList.js';
import Footer from './Footer.js';

// 6.	In App.js, render the following content only when isLoggedIn is true: 
// o	Inside the conditional block, render one <section> containing <Controls /> o Inside the conditional block, render one <section> containing the user list heading and <UserList /> 
// o	Inside the conditional block, render <Footer /> 

function App() {
  let currentYear = new Date().getFullYear();
  let isLoggedIn = true;
  return (
    <div className="App">
        <h1>ENSF-381: Full Stack Web Development</h1>
        <p>React Components</p>
        <p>{currentYear}</p>
        <p>{isLoggedIn ? "Welcome back!" : "Please log in."}</p>
        {isLoggedIn && (
          <div>
            <section>
              <Controls />
            </section>
            <section>
              <h2>User List</h2>
              <UserList />
            </section>
            <Footer />
          </div>
        )}
    </div>
  );
}






export default App;