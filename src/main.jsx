import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  createBrowserRouter,
} from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";
import HomePage from "./pages/HomePage.jsx";
import BookPage from "./pages/BookPage.jsx";
import { Provider } from "react-redux";
import store from "./store.js";
import AddBook from "./pages/AddBook.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="" element={<HomePage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="/addbook" element={<AddBook />} />       
          <Route path="product/:id" element={<BookPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </Provider>
);
