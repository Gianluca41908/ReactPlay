import Routing from "./routes/Routing";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routing />
    </>
  );
}

export default App;