import React, { useState, useEffect } from 'react'
import List from './List'
import Alert from './Alert'

function App() {
  const [input, setInput] = useState("")
  const [list, setList] = useState([])
  const [alert, setAlert] = useState({show: false, msg: '', type: ''})
  const [editItem, setEditItem] = useState({id: null, name: ""})
  const [isEditing, setIsEditing] = useState(false)

  function handleSubmit(){
    if (input.trim() === "") {
      setAlert({show: true, msg: "Please enter value", type: "danger"})
      return
    }

    if (isEditing && editItem.id !== null) {
      // You're EDITING - update the item
      setList(list.map((item) => {
        if (item.id === editItem.id) {
          return {...item, name: input}
        }
        return item
      }))
      setAlert({show: true, msg: "Item updated successfully", type: "success"})
      setEditItem({id: null, name: ""})
      setIsEditing(false)
    } else {
      // You're ADDING - create new item
      const newItem = {id: Date.now(), name: input}
      setList([...list, newItem])
      setAlert({show: true, msg: "Item added successfully", type: "success"})
    }
    
    setInput("")
  }

  useEffect(() => {
    if (alert.show) {
      const timeout = setTimeout(() => {
        setAlert({show: false, msg: '', type: ''})
      }, 1000)
      
      return () => clearTimeout(timeout)
    }
  }, [alert])

  function clear(){
    setList([])
    setAlert({show: true, msg: "All items cleared", type: "danger"})
  }

  const deleteItem = (id) => {
    setList(list.filter((item) => item.id !== id))
    setAlert({show: true, msg: "Item deleted", type: "danger"})
  }

  const editHandler = (id, name) => {
    setEditItem({id: id, name: name})
    setInput(name)
    setIsEditing(true)
  }

  // Added useEffect to handle ESC key to cancel editing
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isEditing) {
        setInput("")
        setEditItem({id: null, name: ""})
        setIsEditing(false)
        setAlert({show: true, msg: "Edit cancelled", type: "danger"})
      }
    }
    
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isEditing])

  return(
    <>
      <h2 className="text-center my-4 text-primary fw-bold">Grocery Bud Setup</h2>
      {alert.show && <Alert alert={alert} />}
      
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="input-group input-group-lg shadow-sm">
              <input 
                type="text"
                className='form-control'
                placeholder="Enter grocery item..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              />
              <button 
                className={`btn btn-lg px-4 ${isEditing ? 'btn-success' : 'btn-primary'}`} 
                onClick={handleSubmit}
              >
                {isEditing ? 'Edit' : 'Submit'}
              </button>
              {isEditing && (
                <button 
                  className="btn btn-secondary btn-lg px-4 ms-2"
                  onClick={() => {
                    setInput("")
                    setEditItem({id: null, name: ""})
                    setIsEditing(false)
                    setAlert({show: true, msg: "Edit cancelled", type: "danger"})
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    
      <List list={list} deleteItem={deleteItem} editHandler={editHandler} />
      <div className="btns d-flex justify-content-center mt-5">
        {list.length > 0 ? (
          <button onClick={clear} className="btn btn-danger">Clear All</button>
        ) : (
          <p className="text-muted">No items in the list</p>
        )}
      </div>
    </>
  ) 
}

export default App