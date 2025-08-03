import Chat from "../Chat/Chat";
import "./Phone.css";
import user1 from "../../assets/icons/first.png";
import user2 from "../../assets/icons/second.png";
function Phone({ searches, setSearches, modal, setModal, images, title, setTitile, note, setNote,setImages }) {
  return (
    <div className="phone container">
      <Chat
        user="Александр"
        chat="Chat #1"
        img={user1}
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
      <Chat
        user="Евгений"
        chat="Chat #2"
        img={user2}
        searches={searches}
        setSearches={setSearches}
        modal={modal}
        setModal={setModal}
        images={images} title={title}
        setTitile={setTitile}
        note={note}
        setNote={setNote}
        setImages={setImages}
      />
    </div>
  );
}

export default Phone;
