import { useState } from "react"
import axios from "axios"
function App() {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState("")
  const [result, setResult] = useState(null)
  const handleUpload = async () => {

  const formData = new FormData()

  formData.append("file", file)

  formData.append("job_description", jobDescription)

  try {

    const response = await axios.post(
      "http://127.0.0.1:8000/upload-resume",
      formData
    )

    setResult(response.data)

  } catch (error) {

    console.log(error)

  }
}

  return (

    <div style={{ padding: "40px" }}>

      <h1 className="text-5xl font-bold text-blue-600">
         HireSense AI
      </h1>

      <h3 className="text-xl mt-4 text-gray-600">
          AI Resume Matching Platform
      </h3>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <textarea
       rows="10"
       cols="50"
       placeholder="Paste Job Description Here"
       value={jobDescription}
       onChange={(e) => setJobDescription(e.target.value)}
      />

      <br /><br />

      <button  onClick={handleUpload}>Analyze Resume</button>
      {
  result && (

    <div>

      <h2>Analysis Result</h2>

      <h3>Match Percentage:</h3>
      <p>{result.match_percentage}%</p>

      <h3>Skills Found:</h3>
      <ul>
        {
          result.skills_found.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))
        }
      </ul>

      <h3>Missing Skills:</h3>
      <ul>
        {
          result.missing_skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))
        }
      </ul>

    </div>
  )
}
    </div>
  )
}

export default App