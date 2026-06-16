import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [session, setSession] = useState(null)
  const [file, setFile] = useState(null)
  const [files, setFiles] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signInWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  async function uploadFile() {
    if (!file) return

    const fileName = `${Date.now()}-${file.name}`

    const { error } = await supabase.storage
      .from('files')
      .upload(fileName, file)

    if (error) {
      alert(error.message)
    } else {
      alert('File uploaded successfully!')
      fetchFiles()
    }
  }

  async function fetchFiles() {
    const { data, error } = await supabase.storage
      .from('files')
      .list()

    if (!error) {
      setFiles(data)
    }
  }

  async function deleteFile(fileName) {
    const { error } = await supabase.storage
      .from('files')
      .remove([fileName])

    if (error) {
      alert(error.message)
    } else {
      alert('File deleted successfully!')
      fetchFiles()
    }
  }

  useEffect(() => {
    if (session) {
      fetchFiles()
    }
  }, [session])

  if (!session) {
    return (
      <div
        style={{
          padding: 40,
          textAlign: 'center',
          fontFamily: 'Arial',
        }}
      >
        <h1>☁️ Cloud Storage System</h1>

        <button
          onClick={signInWithGoogle}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          Sign In with Google
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        padding: 40,
        fontFamily: 'Arial',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1>☁️ Cloud Storage System</h1>

        <button
          onClick={signOut}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
          }}
        >
          Logout
        </button>
      </div>

      <hr />

      <br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {' '}

      <button
        onClick={uploadFile}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
        }}
      >
        Upload File
      </button>

      <br />
      <br />

      <h2>Your Files</h2>

      <ul>
        {files.map((f) => {
          const publicUrl =
            supabase.storage
              .from('files')
              .getPublicUrl(f.name).data.publicUrl

          return (
            <li
              key={f.name}
              style={{
                marginBottom: '12px',
              }}
            >
              {f.name}

              {' '}

              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
              >
                View
              </a>

              {' '}

              <button
                onClick={() => deleteFile(f.name)}
                style={{
                  marginLeft: '10px',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default App