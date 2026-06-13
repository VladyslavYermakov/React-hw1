import Name from './components/Name';
import Welcome from './components/Welcome';
import Website from './components/Website';
import Image from './components/Image';
import Numbers from './components/Numbers';
import Colors from './components/Colors';
import './App.css';
const name = "Vlad"
const website = {
    siteName: "Google",
    url: "https://www.google.com/",
};

function App() {
  return (
    <div className="App">
      <Name name={name}/>
      <Welcome/>
      <Image/>
      <Website website={website} />;
      <Numbers/>
      <Colors/>
    </div>
  )
}

export default App;
