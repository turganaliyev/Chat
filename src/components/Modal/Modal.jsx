import "./Modal.css";
function Modal({ modal,user, setModal, title, setTitile, note, setNote,images,setImages }) {
  const addUrl = () => {
    if (note.trim() && title.trim()) {
      const newUrl = {
        id: images.length + 1,
        title: title,
        createdBy: user,
        comment: note,
        data: new Date().toLocaleTimeString(),
      };
      setImages([...images, newUrl]);
      setTitile("");
      setNote("");
      setModal(false);
    }
    //
  };
  return (
    <div className={`modal ${modal ? "active" : ""}`}>
      <div className="modal__content">
        <h1>Отправить картинку</h1>
        <label htmlFor="title">
          <span>URL</span>
          <input
            type="url"
            placeholder="URL"
            value={title}
            onChange={(e) => setTitile(e.target.value)}
          />
        </label>
        <label htmlFor="note">
          <span>Комментарий</span>
          <input
            type="text"
            placeholder="Комментарий"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
        <div className="modal__form">
          <button onClick={() => setModal(false)}>Отмена</button>
          <button onClick={addUrl}>ОТПРАВИТЬ</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
