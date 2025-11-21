import Header from "./components/Header";
import Post from "./components/Post";
import SideBar from "./components/SideBar";
import "./style.css";

function App() {
  return (
    <div>
      <Header />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div>
          <Post />
          <Post />
        </div>
        <div>
          <SideBar />
        </div>
      </div>
    </div>
  );
}

export default App;
