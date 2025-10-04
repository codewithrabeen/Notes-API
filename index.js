const express = require('express');
const app = express();

const Port = 8000;

// Build-in Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// Hardcoded notes data
let notes = [
  {id: 1,
  title: "First Note",
  content: "This is my first note"
},
{id: 2, 
  title: "Seccond Note",
  content: "This is my seccond note"
},
];

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if(!note) {
    return res.status(404).json({message:"Note note found"})
  }
  res.json(note);

});

// Create a new note
app.post("/notes", (req, res) => {
  const {title, content} = req.body; // it's working becouse we added app.use(express.json());  it allowes express to read JSON
  if(!title || !content) {
    return res.status(400).json({message:"title and content are required"})
  }
  const newNote = {
  id: notes.length ? notes[notes.length -1].id + 1 : 1,
  title,
  content,
};
  notes.push(newNote);
  res.status(201).json( {message:"Success", note: newNote});
});
app.put("/notes/:id", (req, res) => {
   const note = notes.find(n => n.id === parseInt(req.params.id));
  if(!note) {
    return res.status(404).json({message:"Note note found"})
  }
  const {title, content} = req.body;
  if(title) note.title = title;
  if(content) note.content = content;
  res.json({message: "Updated successfully", note })
});

app.delete("/notes/:id", (req, res) => {
 const noteIndex = notes.find(n => n.id === parseInt(req.params.id));

  if(noteIndex === -1) {
    return res.status(404).json({message:"Note note found"})
  }

  const deleteNote = notes.splice(noteIndex, 1); // remove from array
  res.json({message:"Deleted successfully", note: deleteNote[0]});
})



app.listen(Port, () => {
  console.log("Server is running on Port", Port
)});

