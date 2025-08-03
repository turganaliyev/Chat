import React, { useState } from "react";
import Phone from "./components/Phones/Phone";
import "./App.css";
function App() {
  const [searches, setSearches] = useState([]);
  const [images, setImages] = useState([]);
  //
  const [modal, setModal] = useState(false);
  //
  const [title, setTitile] = useState("");
  const [note, setNote] = useState("");

  //
  return (
    <div className="app">
      <Phone
        searches={searches}
        setSearches={setSearches}
        modal={modal}
        setModal={setModal}
        images={images}
        title={title}
        setTitile={setTitile}
        note={note}
        setNote={setNote}
        setImages={setImages}
      />
    </div>
  );
}

export default App;
