import Fruits from "./components/fruits.jsx";
import Events from "./components/events.jsx";
import Penn from "./components/pen.jsx";
import Book from "./components/book.jsx";
import {p1, p2} from "./components/pen_lib.jsx";
import {b1, b2} from "./components/library.jsx";
import "./index.css";
export default function App() {
  return (
    <>
      <h1> Store</h1>
      <Book book={b1} />
      <Book book={b2} />
      <Penn pen={p1} />
      <Penn pen={p2} />
      <Fruits />
      <Events />
    </>
  );
}