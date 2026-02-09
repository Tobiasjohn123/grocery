import React from 'react'
 
 
const List = ({list,deleteItem, editHandler}) => {
  return(
    <>
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-6">
            {list.length > 0 && (
              <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">📋 Shopping List</h5>
                </div>
                <ul className="list-group list-group-flush">
                  {list.map((lists, index) => {
                    return(
                      <li key={lists.id} className="list-group-item d-flex align-items-center">
                        <span className="badge bg-secondary rounded-circle me-3">{index + 1}</span>
                        <span className="fs-5">{lists.name}  
                      
                        </span>
                            <div className="btn-3  ">
                            <div className="del" onClick={()=> deleteItem(lists.id)}>  🗑️ </div>
                            <div className="edit"  onClick={()=>editHandler(lists.id,lists.name)}> ✏️ </div>
                          </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  ) 
}

export default List