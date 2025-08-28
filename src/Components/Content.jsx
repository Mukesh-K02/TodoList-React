import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { IoIosAddCircle } from "react-icons/io";

const Content = () => {
  // -->object creation
  let [items, setItems] = useState([
    { id: 1, label: "HTML&CSS", checked: true },
    { id: 2, label: "JavaScript", checked: true },
    { id: 3, label: "React", checked: false },
  ]);

  let [newItem, setNewItem] = useState("");

  let [isEditing, setIsEditing] = useState(false);

  let [currentElementId, setCurrentElementId] = useState(null);

  let handleChecked = (id) => {
    let newListItems = items.map((item) => {
      return item.id == id ? { ...item, checked: !item.checked } : item;
    });

    setItems(newListItems);
  };

  let handleUpdate = (id) => {
    let listItem = items.find((item) => item.id === id);

    // console.log(listItem);

    setIsEditing(true);

    setNewItem(listItem.label);

    setCurrentElementId(id);
  };

  let handleDelete = (id) => {
    let newItems = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });

    // console.log(newItems);
    setItems(newItems);
  };

  let handleAddOrSaveItem = () => {
    if (isEditing) {
      let newListItems = items.map((item) => {
        return item.id === currentElementId
          ? { ...item, label: newItem }
          : item;
      });
      setItems(newListItems);
      setCurrentElementId(null);
      setIsEditing(false);
    } else {
      setItems([
        ...items,
        { id: items.length + 1, label: newItem, checked: false },
      ]);
    }
    setNewItem("");
  };
  return (
    <main>
      {/* <Shop/> */}
      <div>
        {/* input text handling */}
        <input
          type="text"
          value={newItem}
          placeholder="Add New Item"
          onChange={(a) => {
            setNewItem(a.target.value);
          }}
        />
        <button onClick={handleAddOrSaveItem}>
          {isEditing ? <CiSaveDown2 color="green"/> : <IoIosAddCircle color="blue" />
}
        </button>
      </div>
      <ul>
        {
          // mapping the items
          items.map((item) => {
            return (
              <li key={item.id} className="item">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => handleChecked(item.id)}
                />
                <label>{item.label}</label>

                <FaEdit id="edit"
                  role="button"
                  tabIndex={0}
                  onClick={() => handleUpdate(item.id)}
                />

                <FaTrash id="delete"
                  role="button"
                  tabIndex={0}
                  onClick={() => handleDelete(item.id)}
                />
              </li>
            );
          })
        }
      </ul>
    </main>
  );
};

export default Content;
