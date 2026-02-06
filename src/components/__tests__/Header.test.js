import { render } from "@testing-library/react";
import Header from "../Header";
import { Provider } from "react-redux";
import store from "../store";
import { MemoryRouter } from "react-router-dom";

test("Logo should load on rendering header", () => {
  const { getByAltText } = render(
    <Provider store={store}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );

  const logo = getByAltText("logo");
  expect(logo).toBeInTheDocument();
});
