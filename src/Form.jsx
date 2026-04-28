import { useState, useEffect } from 'react'
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography'
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};


const Form = () => {

    const [textvalue, setValue] = useState("");
    // const [items, setItems] = useState([]);
    const [items, setItems] = useState(() => {
        const saved = localStorage.getItem("items");
        return saved ? JSON.parse(saved) : [];
    });

    const [filter, setFilter] = useState("all");
    const filteredTasks = items.filter((item) => {
        if(filter === 'active') return !item.completed;
        if(filter === 'completed') return item.completed;
        return true;

    })
    const [editItemIndex, setEditItemIndex] = useState(null);
    const [editItem, setEditItem] = useState({ text: "" });


    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setEditItemIndex(null)
        setEditItem("");
    };



    const handleKeyDown = (e) => {
        if (textvalue.trim() !== "") {
            setItems((prev) => [...prev, { text: textvalue, completed: false }]);
            setValue("");
        }
    }

    // Save to localStorage whenever items change
    useEffect(() => {
        localStorage.setItem("items", JSON.stringify(items));
    }, [items]);

    const handleEditSubmit = (e) => {
        const updatedItems = [...items];
        console.log(updatedItems[editItemIndex]);
        updatedItems[editItemIndex] = editItem;
        setItems(updatedItems)
        handleClose();
    }

    const handleDelete = (indexdel) => {
        console.log(indexdel);
        setItems(items.filter((item, i) => (i !== indexdel)))
    }


    const handleEdit = (index) => {

        console.log(items);
        console.log(items[index]);

        setEditItem(items[index]);
        setEditItemIndex(index)
        setOpen(true);
    }

    return (
        <div>
            <p>This is a form. Please add to-do list in textbox</p>
            <label>
                Text input: <input name="myInput" type="text" value={textvalue} onChange={(e) => setValue(e.target.value)} />
            </label>
            <br />
            <button type="submit" onClick={handleKeyDown}>Add</button>

            <div>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("active")}>Active</button>
                <button onClick={() => setFilter("completed")}>Completed</button>
            </div>

            {filteredTasks.map((task, index) => (
                <div className="form-check" key={index}>
                    <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" checked={task.completed} onChange={() =>
                setItems(
                  items.map((i,indexi) =>
                    indexi === index
                      ? { ...i, completed: !i.completed }
                      : i
                  )
                )
              }/>
                    <label className="form-check-label" htmlFor="flexCheckDefault">
                        {task.text}
                        <button type="submit" onClick={() => handleEdit(index)}><i className="fa-solid fa-edit"></i></button>
                        <button type="submit" onClick={() => handleDelete(index)}><i className="fa-solid fa-trash"></i></button>
                    </label>
                </div>
            ))}

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={{ ...style, position: "relative" }}>
                    <IconButton
                        onClick={handleClose}
                        sx={{ position: "absolute", top: 8, right: 8 }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Edit
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        <label>
                            <input name="myInputEdit" type="text" value={editItem.text || ""} onChange={(e) => setEditItem({ ...editItem, text: e.target.value })} />
                        </label>
                        <button type="submit" onClick={handleEditSubmit}>Save</button>
                    </Typography>
                </Box>
            </Modal>
        </div>
    )
}

export default Form