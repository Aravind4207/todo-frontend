import { useEffect, useState } from "react";
export default function Todo() {
    const [title , setTitle] = useState("");
    const [description , setDescription] = useState("");
    const [todos , setTodos] = useState([]);
    const [error , setError] = useState("");
    const [message , setMessage] = useState("");
    const [editId , setEditId] = useState(-1);

    //edit
    const [editTitle, setEditTitle] = useState("");
    const [editDescription , setEditDescription] = useState("");


    // const apiUrl = "https://todo-backend-slk6.onrender.com"

    // const apiUrl = async () => {
    // try {
    // const response = await fetch("https://todo-backend-slk6.onrender.com");
    // const data = await response.json();
    // console.log(data);
    //  } catch (error) {
    // console.error("Error fetching items:", error);
    //  }
    // };
    // `${process.env.REACT_APP_API_URL}/todos`
    // apiUrl + "/todos"
    // "https://todo-backend-slk6.onrender.com/todos"
    const handleSubmit = () => {
        setError("");
        // check inputs
        if(title.trim() !== "" && description.trim() !== ""){
            fetch("https://todo-backend-slk6.onrender.com/todos" , {
                method : "post" ,
                headers : {
                    "content-type" : "application/json"
                },
                body : JSON.stringify({title , description})
            }).then ((res) => {
                if(res.ok){
                    setTodos([...todos , {title , description}])
                    setMessage ("Item added successfully")
                    setTimeout(() => {
                        setMessage("");
                    }, 3000);
                }else {
                    setError(" Unable to cretae Todo items")
                }
            }).catch((error) => {
                setError(" Unable to cretae Todo items")
            })

        }
    }

    useEffect(() => {
        const getItems = async () => {
        try{
        await fetch ("https://todo-backend-slk6.onrender.com/todos")
        .then((res) => res.json())
        .then((res) => {
            setTodos(res);
        })}catch (error){
            setError(" Unable to fetch Todo item")
        }
    };
    getItems();
    },[]);

    

    const handleEdit = (item )=> {
        setEditId(item._id);
        setEditTitle(item.title);
        setEditDescription(item.description);
    }

    const handleUpdate = () =>{
        setError("");
        // Update inputs
        if(editTitle.trim() !== "" && editDescription.trim() !== ""){
            fetch("https://todo-backend-slk6.onrender.com/todos"+editId, {
                method : "PUT" , 
                headers : {
                    "content-type" : "application/json"
                },
                body : JSON.stringify({title : editTitle , description : editDescription})
            }).then ((res) => {
                if(res.ok){
                    //Update item list
                    const updatedTodos = todos.map((item) => {
                        if (item._id === editId){
                            item.title = editTitle;
                            item.description = editDescription;
                        }
                        return item;
                    })
                    setTodos(updatedTodos)
                    setMessage ("Item updated successfully")
                    setTimeout(() => {
                        setMessage("");
                    }, 3000);

                    setEditId(-1);

                }else {
                    setError(" Unable to  Todo items")
                }
            }).catch((error) => {
                setError(" Unable to create Todo items")
            })

        }
    }

    const handleEditCancle = () => {
        setEditId(-1);
    }

    const handleDelete = (id) => {
        if(window.confirm("Are you sure to delete this item?"))
        fetch("https://todo-backend-slk6.onrender.com/todos" + id , {
           method : "DELETE" 
        })
        .then(() => {
            const updatedTodos = todos.filter((item) => item._id !== id);
            setTodos(updatedTodos);
        })
    }




    return <>
    <div className="row p-3 bg-success text-light align-center text-center">
        <h1> ToDo Project with MERN Stack</h1>
    </div>
    <div className="row mt-3">
        <h3> Add Items</h3>
        <p className="text-success">{message}</p>
        <div className="form-group  d-flex gap-2">
            <input  className="form-control" onChange={(e) => setTitle(e.target.value)} value={title}  type="text" placeholder=" item" />
            <input  className="form-control" onChange={(e) => setDescription(e.target.value)} value={description} type="text" placeholder=" Description" />
            <button className="btn btn-dark" onClick={handleSubmit}>Submit</button>
        </div>
        {error && <p className="text-danger ">{error}</p>}
    </div>
    <div className="row mt-3"> 
        <h3>Tasks</h3>
        <div className="col-md-6"> 
           <ul className="list-group ">
                {
                todos.map(( item) => 
                <li className="list-group-item bg-info d-flex  justify-content-between my-2"> 
                    <div className=" d-flex flex-column me-2">
                        { 
                            editId === -1 || editId !== item._id ? <>
                        <span className="fw-bold">{item.title}</span>
                        <span>{item.description}</span>
                        </>:<>
                            <div className="form-group  d-flex gap-2">
                                <input  className="form-control" onChange={(e) => setEditTitle(e.target.value)} value={editTitle}  type="text" placeholder=" item" />
                                <input  className="form-control" onChange={(e) => setEditDescription(e.target.value)} value={editDescription} type="text" placeholder=" Description" />
                                
                            </div>
                        </>
                    }
                    </div>
                    <div className="d-flex gap-2">
                        { editId === -1 || editId !== item._id? <button className="btn btn-warning" onClick = {() => handleEdit(item)}> Edit</button> : <button className="btn btn-warning" onClick={handleUpdate}>Update</button>}
                        { editId === -1 || editId !== item._id ? <button className="btn btn-danger" onClick = {() => {handleDelete(item._id)}} > Delete</button> :
                        <button className="btn btn-danger" onClick={handleEditCancle}> Cancle</button> }
                    </div>
                </li>
                )}
            </ul>  
        </div>
       
    </div>
    </>
    }