import React from "react";
import "./App.css"
import { useState } from "react";
import axios from "axios";
function App() {
  const [longURL, setLongURL] = useState("");
  const [shortURL, setShortURL] = useState("");
  const [allURLs, setAllURLs] = useState([]);

  const getShortURL = async () => {
    try {
      const serverResponse = await axios.post("http://localhost:3000/url/shortURL", {
        longURL: longURL
      })
      console.log("data send to backend successfully", longURL);
      setShortURL(serverResponse.data.shortURL);
      setLongURL("");

    }
    catch (err) {
      console.log("error handling post request ", err)
    }
  }

  const getAllUrls = async () => {
    try {
      const response = await axios.get("http://localhost:3000/url/getAll");
      setAllURLs(response.data);
    }
    catch (err) {
      console.log("error in getting all urls", err)
    }
  }
  return (
    <>
    <h1>URL Shortner </h1>
      <p>Paste your URL here ...</p>
      <input type="text" value={longURL} placeholder="Enter URL ..." onChange={(e) => { setLongURL(e.target.value) }} />
      <button onClick={getShortURL}>Get Short URL</button>

      {
        shortURL && (
          <>
            <h3>Your Short URL is : <a href={`http://localhost:3000/${shortURL}`}>{shortURL}</a></h3>
      
           
          </>
        )
      }


      <>
        
        <button className="allURLBtn" onClick={getAllUrls}>Get All URLs</button>
        {allURLs.length > 0 && (
          <table className="mappingTable">
            <thead>
              <tr>
                <th className="short-url">Short URL</th>
                <th>Long URL</th>
              </tr>
            </thead>
            <tbody>
              {
                allURLs.map((e) => {
                  return (
                    <tr key={e._id}>
                      <td className="short-url">   
                        <a href={`http://localhost:3000/${e.shortURL}`}>{e.shortURL}</a>
                      </td>
                      <td>{e.longURL}</td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        )}
      </>
    </>
  )

}
export default App;
