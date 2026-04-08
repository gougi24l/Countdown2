import { useState } from "react";
import "../styles/gen.css";

export const GenreSelection = ({ data }) => {
  const [showFiction, setShowFiction] = useState(true);
  const [showNonFiction, setShowNonFiction] = useState(true);
  const [showChildren, setShowChildren] = useState(true);
  const [basket, setBasket] = useState([]);

  const fictionBooks = data.fiction;
  const nonFictionBooks = data["non-fiction"];
  const childrenBooks = data.children;

  const addToBasket = (book) => {
    setBasket([...basket, book]);
  };

  const removeFromBasket = (indexToRemove) => {
    setBasket(basket.filter((_, index) => index !== indexToRemove));
  };

  const totalPrice = basket.reduce((total, book) => total + book.price, 0);

  return (
    <div className="outer-box">
      <h1>Online Bookstore</h1>

      <div className="button-group">
        <button onClick={() => setShowFiction(!showFiction)}>
          {showFiction ? "Hide Fiction" : "Show Fiction"}
        </button>

        <button onClick={() => setShowNonFiction(!showNonFiction)}>
          {showNonFiction ? "Hide Non-Fiction" : "Show Non-Fiction"}
        </button>

        <button onClick={() => setShowChildren(!showChildren)}>
          {showChildren ? "Hide Children" : "Show Children"}
        </button>
      </div>

      {showFiction && (
        <>
          <h2>Fiction</h2>
          {fictionBooks.map((book, index) => (
            <div key={index} className="book-card">
              <p>
                <i>{book.title}</i>, {book.author}, ${book.price.toFixed(2)}
              </p>
              <button onClick={() => addToBasket(book)}>Add to Basket</button>
            </div>
          ))}
        </>
      )}

      {showNonFiction && (
        <>
          <h2>Non-Fiction</h2>
          {nonFictionBooks.map((book, index) => (
            <div key={index} className="book-card">
              <p>
                <i>{book.title}</i>, {book.author}, ${book.price.toFixed(2)}
              </p>
              <button onClick={() => addToBasket(book)}>Add to Basket</button>
            </div>
          ))}
        </>
      )}

      {showChildren && (
        <>
          <h2>Children</h2>
          {childrenBooks.map((book, index) => (
            <div key={index} className="book-card">
              <p>
                <i>{book.title}</i>, {book.author}, ${book.price.toFixed(2)}
              </p>
              <button onClick={() => addToBasket(book)}>Add to Basket</button>
            </div>
          ))}
        </>
      )}

      <h2>Basket</h2>

      {basket.length === 0 ? (
        <p>Your basket is empty.</p>
      ) : (
        <>
          {basket.map((book, index) => (
            <div key={index} className="basket-item">
              <p>
                <i>{book.title}</i>, ${book.price.toFixed(2)}
              </p>
              <button onClick={() => removeFromBasket(index)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};