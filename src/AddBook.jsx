import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';


function AddBook(props) {
  
    const [open, setOpen] = useState(false);
    
    const [books, setBooks] = useState({Title: '', Author: '', Year: '', Isbn: '', Price: '',});



    const handleOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    }

    const handleSave = () => {
        props.addBook(books);
        handleClose();
    }

    const inputChanged = (event) => {
        setBooks({...books, [event.target.name]: event.target.value});
    }

      return(
    <>
      <Button variant="outlined" onClick={handleOpen}>
        Add book
      </Button>
     <Dialog open={open}>
       <DialogTitle>New book</DialogTitle>
       <DialogContent> 
         <TextField
            name="Title"
            value={books.Title}
            onChange={inputChanged}
            margin="dense"
            label="Title"
            fullWidth
          /> 
         <TextField
            name="Author"
            value={books.Author}
            onChange={inputChanged}
            margin="dense"
            label="Author"
            fullWidth
          />
         <TextField
            name="Year"
            value={books.Year}
            onChange={inputChanged}
            margin="dense"
            label="Year"
            fullWidth
          />
         <TextField
            name="Isbn"
            value={books.Isbn}
            onChange={inputChanged}
            margin="dense"
            label="ISBN"
            fullWidth
          />
         <TextField
            name="Price"
            value={books.Price}
            onChange={inputChanged}
            margin="dense"
            label="Price"
            fullWidth
          />
      </DialogContent>
      <DialogActions>
         <Button color="primary" onClick={handleClose}>Cancel</Button>
         <Button color="primary" onClick={handleSave}>Save</Button>
      </DialogActions>
     </Dialog> 
    </>
  );
}

export default AddBook;
