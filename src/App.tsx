import { Box } from "@mui/material";
import Header from "./layout/Header";
import Container from "./layout/Container";
import { Provider } from "react-redux";
import { store } from "./store/profile";

function App() {
  return (
    <Provider store={store}>
      <Box bgcolor={"#F6F7F8"}>
        <Header />
        <Container />
      </Box>
    </Provider>
  );
}

export default App;
