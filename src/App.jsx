import { useState } from 'react';

function App() {
  const items = ["Milk", "Bread", "Eggs"];
  const [ingredients, setIngredients] = useState(items);

  function MarkBought({ index }) {
    return (
      <button value={index} onClick={() => {
        const newItems = [...ingredients];
        newItems[index] = "✅" + ingredients[index];
        setIngredients(newItems);
      }}>Bought</button>
    )
  }

  function ResetList() {
    return (
      <button onClick={() => {
        setIngredients(items);
      }}>
        Reset
      </button>
    )
  }

  return (
    <>
      <ul>
        {ingredients.map((item, index) => {
          return (
            <li
              key={item}>
              {item}
              <MarkBought index={index} />
            </li>
          )
        })}
      </ul>
      <ResetList />
    </>
  )
}


export default App;