import { useState, useEffect } from "react"

export default function Main() {
  const [memeContent, setMemeContent] = useState({
    topText : 'One does not simply',
    bottomText : 'walk into mordor',
    imageUrl : 'http://i.imgflip.com/1bij.jpg'
  })

  const [memes, setMemes] = useState([]);

  function handleChange(event) {
    const { value, name } = event.currentTarget;

    setMemeContent(prevMemeContent => ({
      ...prevMemeContent,
      [name] : `${value}`
      })
    )
  }

  function randomIndex() {
    // A random number between 0 - 99
    return Math.floor(Math.random() * 100);
  }

  function changeImage() {
    setMemeContent(prevMemeContent => ({
      ...prevMemeContent,
      imageUrl : memes[randomIndex()].url
    }))
  }

  useEffect(() => {
    fetch('https://api.imgflip.com/get_memes')
      .then(res => res.json())
      .then(data => setMemes(data.data.memes));

  }, [])

  return (
    <main>
      <div className="form">
          <label>Top Text
              <input
                  type="text"
                  placeholder="One does not simply"
                  name="topText"
                  onChange={handleChange}
                  value={memeContent.topText}
              />
          </label>

          <label>Bottom Text
              <input
                  type="text"
                  placeholder="Walk into Mordor"
                  name="bottomText"
                  onChange={handleChange}
                  value={memeContent.bottomText}
              />
          </label>
          <button onClick={changeImage}>Get a new meme image</button>
      </div>
      <div className="meme">
          <img src={memeContent.imageUrl} />
          <span className="top">{memeContent.topText}</span>
          <span className="bottom">{memeContent.bottomText}</span>
      </div>
  </main>

  )
}