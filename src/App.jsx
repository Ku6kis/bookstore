import { useState, useEffect } from 'react';
import './App.css';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import AddBook from './AddBook';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';

function App() {

  const [books, setBooks] = useState([]);

    const [colDefs, setColDefs] = useState([
      
    { field: 'Title', sortable: true, filter: true},
    { field: 'Author', sortable: true, filter: true},
    { field: 'Year', sortable: true, filter: true},
    { field: 'Isbn', sortable: true, filter: true},
    { field: 'Price', sortable: true, filter: true},
    { 
      headerName: '',
      field: 'id',
      width: 90,
      cellRenderer: params => 
      <IconButton onClick={() => deleteBook(params.value)} size="small" color="error">
        <DeleteIcon />
      </IconButton> 
    }

  ]);
  useEffect(() => {
    fetchBooks();
  }, [])

    // Add keys to the todo objects
    const addKeys = (data) => {
    const keys = Object.keys(data);
    const valueKeys = Object.values(data).map((item, index) => 
    Object.defineProperty(item, 'id', {value: keys[index]}));
    setBooks(valueKeys);
  }

  const fetchBooks = () => {
    fetch('https://bookstore-56a75-default-rtdb.europe-west1.firebasedatabase.app/books.json')
    .then(response => response.json())
    .then(data => addKeys(data))
    .catch(err => console.error(err))
  }

  const addBook = (newBook) => {
    fetch('https://bookstore-56a75-default-rtdb.europe-west1.firebasedatabase.app/books.json',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newBook)
      })
      .then(response => fetchBooks())
      .catch(err => console.error(err))
  }
  
  const deleteBook = (id) => {
    fetch(`https://bookstore-56a75-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })

    .then(response => fetchBooks())
    .catch(err => console.error(err))
  } 

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar> 
      <AddBook addBook={addBook} />
      <div style={{ height: 500, width: 1100 }}> 
        <AgGridReact 
          rowData={books}
          columnDefs={colDefs}
        />
      </div>
      </>
   );
}

export default App;