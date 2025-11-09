import { useState,useEffect } from 'react'
import './App.css'

function App() {

  const [note,setNote] = useState("")
  const [allnote,setAllnote] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"))
    if (storedNotes) {
      setAllnote(storedNotes)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(allnote))
  }, [allnote])

  const handleAddNote = ()=>{
    if(!note.trim()){
      alert("Please add something..")
    }else{
      if(selectedId){
        setAllnote(allnote.map(item=>
          item.id === selectedId? {...item, note} : item
        ))
        setSelectedId(null)
    }else{
      setAllnote([...allnote,{id:Date.now(),note}])      
    }
    setNote("")
    }
  }

  const handleRemoveNote = (id)=>{
    setAllnote(allnote?.filter(item=>item.id!=id))
    if(id === selectedId){
      setNote("")
      setSelectedId(null)
    }
  }

  const handleSelectNote = (item) => {
    setNote(item.note)
    setSelectedId(item.id)
  }

  const getPreviewText = (text) => {
    const words = text.split(" ")
    if (words.length <= 3) return text
    return words.slice(0, 3).join(" ") + "..."
  }

  return (
    <div className='container my-5'>
      <h1 className='text-center my-5'>NOTE-APP</h1>
      <div className='row'>
        <div className='col-4 border rounded' style={{height:'80vh'}}>
          <h5 className='text-body-secondary text-start m-3'>notes</h5>
            <ul className='list-group'>{
                allnote?.map(item=>(
                  <li key={item?.id} className={`list-group-item d-flex justify-content-between align-items-center ${selectedId === item.id ? 'active text-white' : ''}`}
                style={{ cursor: 'pointer' }}><span onClick={() => handleSelectNote(item)}>{getPreviewText(item.note)}</span><button onClick={()=>handleRemoveNote(item?.id)} className='btn'><i className="fa-solid fa-trash"></i></button></li>
                ))
                }</ul>
        </div>
        <div className='col-8' style={{position:'relative'}}>
          <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder='enter here' className='form-control w-100 text-start' style={{height:'80vh'}}></textarea>
          <button onClick={handleAddNote} className="btn btn-primary" type="button" style={{position:'absolute', bottom: '10px', right: '10px'}}>{selectedId ? "Update Note" : "Add Note"}</button>
        </div>
      </div>
    </div>
  )
}

export default App
